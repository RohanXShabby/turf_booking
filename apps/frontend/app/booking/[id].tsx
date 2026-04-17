import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { venueService } from '@/src/services/venue.service';
import { bookingService } from '@/src/services/booking.service';
import { paymentService } from '@/src/services/payment.service';
import { useAuth } from '@/src/context/AuthContext';

export default function BookingScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { user } = useAuth();
    const [venue, setVenue] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    
    // Default form states
    const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
    const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('18:00'); // Dummy slot
    
    // Basic slot array for presentation
    const timeSlots = ['16:00', '17:00', '18:00', '19:00', '20:00', '21:00'];

    useEffect(() => {
        if (id) {
            loadVenueDetail();
        }
    }, [id]);

    const loadVenueDetail = async () => {
        try {
            const response = await venueService.getVenueById(id as string);
            setVenue(response);
        } catch (error) {
            console.error('Error loading venue detail:', error);
            Alert.alert('Error', 'Failed to load venue details');
        } finally {
            setLoading(false);
        }
    };

    const handleBooking = async () => {
        if (!user) {
            Alert.alert('Error', 'Please login to continue booking');
            return;
        }

        try {
            setProcessing(true);
            
            // 1. Create Booking
            const createBookingRes = await bookingService.createBooking({
                venue: id as string,
                date: selectedDate,
                startTime: selectedTimeSlot,
                endTime: String(parseInt(selectedTimeSlot.split(':')[0]) + 1) + ':00',
            });

            const bookingId = (createBookingRes as any)._id || (createBookingRes as any).data?._id;
            const amount = venue.pricing?.basePrice || 1000;

            // 2. Create Payment Order via backend
            const orderRes = await paymentService.createOrder({
                bookingId: bookingId,
                amount: amount,
                currency: 'INR'
            });

            if (!orderRes || !orderRes.data) {
                throw new Error('Failed to create payment order');
            }

            const { orderId, paymentId } = orderRes.data;

            // 3. Open Razorpay Interface
            const razorpayResponse = await paymentService.initiateRazorpayPayment({
                description: `Booking at ${venue.name}`,
                image: venue.images?.[0],   
                currency: 'INR',
                key: process.env.EXPO_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_placeholder', 
                amount: amount * 100,
                name: venue.name,
                order_id: orderId,
                email: user?.email,
                contact: '9999999999',
                customerName: user?.name,
            });

            // 4. Verify Payment with backend
            await paymentService.verifyPayment({
                paymentId: paymentId,
                razorpay_order_id: razorpayResponse.razorpay_order_id,
                razorpay_payment_id: razorpayResponse.razorpay_payment_id,
                razorpay_signature: razorpayResponse.razorpay_signature
            });

            Alert.alert('Success!', 'Your booking was successful.', [
                { text: 'View Bookings', onPress: () => router.replace('/(tabs)/booking' as any) }
            ]);

        } catch (error: any) {
            console.error('Booking err:', error);
            Alert.alert('Payment Failed', error.message || 'The checkout process was interrupted.');
        } finally {
            setProcessing(false);
        }
    };

    if (loading) {
        return (
            <View className="flex-1 justify-center items-center bg-background">
                <ActivityIndicator size="large" color="#15803d" />
            </View>
        );
    }

    if (!venue) {
        return (
            <View className="flex-1 justify-center items-center bg-background">
                <Text className="text-xl font-bold">Venue not found</Text>
            </View>
        );
    }

    return (
        <View className="flex-1 bg-background">
            <Stack.Screen options={{ title: 'Complete Booking', headerShown: true }} />
            
            <ScrollView className="flex-1 px-6 pt-6 bg-background">
                <Text className="text-2xl font-black text-foreground mb-1">{venue.name}</Text>
                <Text className="text-sm font-bold text-muted-foreground mb-8">{venue.location?.address}</Text>

                <Text className="text-lg font-black text-foreground mb-4">Select Schedule</Text>
                <View className="flex-row mb-6">
                    <View className="bg-primary/10 p-4 rounded-xl flex-row items-center flex-1 mr-2 border border-primary/20">
                        <Ionicons name="calendar-outline" size={24} color="#15803d" />
                        <View className="ml-3">
                            <Text className="text-xs font-bold text-muted-foreground uppercase">Date</Text>
                            <Text className="text-base font-black text-primary">{selectedDate}</Text>
                        </View>
                    </View>
                </View>

                <Text className="text-lg font-black text-foreground mb-4">Available Slots</Text>
                <View className="flex-row flex-wrap gap-2 mb-8">
                    {timeSlots.map((slot) => (
                        <TouchableOpacity
                            key={slot}
                            onPress={() => setSelectedTimeSlot(slot)}
                            className={`px-4 py-3 rounded-xl border ${selectedTimeSlot === slot ? 'bg-primary border-primary' : 'bg-card border-border'}`}
                        >
                            <Text className={`font-bold ${selectedTimeSlot === slot ? 'text-primary-foreground' : 'text-foreground'}`}>
                                {slot}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Summary Box */}
                <View className="bg-card border border-border p-5 rounded-2xl mb-8">
                    <Text className="text-lg font-black text-foreground mb-4">Review Summary</Text>
                    <View className="flex-row justify-between mb-2">
                        <Text className="text-muted-foreground font-medium">Turf Charge</Text>
                        <Text className="text-foreground font-bold">₹{venue.pricing?.basePrice || 1000}</Text>
                    </View>
                    <View className="flex-row justify-between mb-2">
                        <Text className="text-muted-foreground font-medium">Convenience Fee</Text>
                        <Text className="text-foreground font-bold">₹0</Text>
                    </View>
                    <View className="h-[1px] bg-border my-2" />
                    <View className="flex-row justify-between">
                        <Text className="text-foreground font-black text-base">Total Payable</Text>
                        <Text className="text-primary font-black text-xl">₹{venue.pricing?.basePrice || 1000}</Text>
                    </View>
                </View>
            </ScrollView>

            <View className="p-6 bg-card border-t border-border mt-auto">
                <TouchableOpacity
                    className="bg-primary h-14 rounded-full justify-center items-center flex-row shadow-lg shadow-primary/30"
                    onPress={handleBooking}
                    disabled={processing}
                >
                    {processing ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <>
                            <Text className="text-primary-foreground font-black text-lg mr-2">Proceed to Pay</Text>
                            <Ionicons name="arrow-forward" size={20} color="white" />
                        </>
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
}
