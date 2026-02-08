import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { venueService } from '@/src/services/venue.service';
import { useEffect, useState } from 'react';

export default function VenueDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const [venue, setVenue] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            loadVenueDetail();
        }
    }, [id]);

    const loadVenueDetail = async () => {
        try {
            const response = await venueService.getVenueById(id as string);
            // Depending on your API structure, you might need to adjust this
            setVenue(response);
        } catch (error) {
            console.error('Error loading venue detail:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View className="flex-1 justify-center items-center bg-background">
                <Text>Loading venue details...</Text>
            </View>
        );
    }

    if (!venue) {
        return (
            <View className="flex-1 justify-center items-center bg-background">
                <Text>Venue not found</Text>
            </View>
        );
    }

    return (
        <ScrollView className="flex-1 bg-background">
            <Stack.Screen
                options={{
                    title: venue.name || 'Venue Details',
                    headerShown: true,
                }}
            />

            <Image
                source={{ uri: venue.images?.[0] }}
                className="w-full h-64"
                resizeMode="cover"
            />

            <View className="p-6">
                <View className="flex-row justify-between items-start mb-4">
                    <View>
                        <Text className="text-2xl font-bold">{venue.name}</Text>
                        <Text className="text-muted-foreground mt-1">{venue.location?.address}</Text>
                    </View>
                    <View className="flex-row items-center bg-primary/10 px-2 py-1 rounded">
                        <Ionicons name="star" size={16} color="#fbbf24" />
                        <Text className="ml-1 font-bold text-primary">{venue.rating}</Text>
                    </View>
                </View>

                <View className="flex-row gap-2 mb-6">
                    {venue.sports?.map((sport: string) => (
                        <View key={sport} className="bg-muted px-3 py-1 rounded-full">
                            <Text className="text-xs font-medium">{sport}</Text>
                        </View>
                    ))}
                </View>

                <View className="bg-card-bg p-4 rounded-xl border border-card-border mb-6">
                    <Text className="text-lg font-bold mb-2">Pricing</Text>
                    <Text className="text-primary text-xl font-bold">₹{venue.pricing?.basePrice}/hr</Text>
                </View>

                <TouchableOpacity
                    className="bg-primary p-4 rounded-xl items-center"
                    onPress={() => router.push(`/booking/${id}` as any)}
                >
                    <Text className="text-primary-foreground font-bold text-lg">Book Now</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}
