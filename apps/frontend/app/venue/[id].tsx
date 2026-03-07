import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView, Platform, StatusBar } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { venueService } from '@/src/services/venue.service';
import { ArenaHeader } from '@/components/arena/arena-header';
import { AmenityItem } from '@/components/arena/amenity-item';
import { RatingsSummary } from '@/components/arena/ratings-summary';
import { BookingBottomBar } from '@/components/arena/booking-bottom-bar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/src/lib/utils';

export default function ArenaDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const [venue, setVenue] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [isFavorite, setIsFavorite] = useState(false);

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
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View className="flex-1 justify-center items-center bg-background">
                <Text className="text-muted-foreground font-medium">Loading arena details...</Text>
            </View>
        );
    }

    if (!venue) {
        return (
            <View className="flex-1 justify-center items-center bg-background">
                <Text className="text-xl font-bold">Arena not found</Text>
                <TouchableOpacity onPress={() => router.back()} className="mt-4 bg-accent px-6 py-3 rounded-xl">
                    <Text className="text-white font-bold">Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    // Prepare amenities data based on venue data
    const amenitiesMap: Record<string, {name: string, icon: any}> = {
      'wifi': { name: 'Free WiFi', icon: 'wifi' },
      'parking': { name: 'Parking', icon: 'car' },
      'showers': { name: 'Showers', icon: 'water' },
      'lockers': { name: 'Lockers', icon: 'lock-closed' },
      'canteen': { name: 'Canteen', icon: 'fast-food' },
    };

    // Default icons if sport is available
    const sportsIcons: Record<string, any> = {
      'football': 'football',
      'cricket': 'baseball',
      'basketball': 'basketball',
    };

    return (
        <View className="flex-1 bg-background">
            <Stack.Screen options={{ headerShown: false }} />
            
            <ScrollView 
              className="flex-1" 
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 160 }}
            >
                {/* Header Section */}
                <ArenaHeader 
                  imageUri={venue.images?.[0]} 
                  isFavorite={isFavorite}
                  onToggleFavorite={() => setIsFavorite(!isFavorite)}
                />

                <View className="px-6 -mt-4 bg-background pt-8 rounded-t-[32px]">
                    {/* Header Info */}
                    <View className="mb-8">
                        <Text className="text-3xl font-black text-foreground mb-2 leading-tight">
                            {venue.name || 'Arena Name'}
                        </Text>
                        <View className="flex-row items-center gap-2">
                           <View className="flex-row items-center bg-accent/10 px-2 py-0.5 rounded-md">
                              <Ionicons name="star" size={14} color="#fbbf24" />
                              <Text className="ml-1 text-sm font-black text-accent">{venue.rating || '4.8'}</Text>
                           </View>
                           <Text className="text-sm font-bold text-muted-foreground tracking-tight underline decoration-muted-foreground/30">
                              (120 Reviews)
                           </Text>
                        </View>
                    </View>

                    {/* Location Card */}
                    <TouchableOpacity className="flex-row items-center p-4 bg-card-bg border border-card-border rounded-3xl mb-8 active:opacity-75">
                        <View className="bg-primary/10 p-3 rounded-2xl mr-4 shadow-sm">
                            <Ionicons name="location" size={24} color="#15803d" />
                        </View>
                        <View className="flex-1">
                            <Text className="text-base font-black text-foreground mb-0.5 line-clamp-1">
                                {venue.location?.name || 'Sports Complex'}
                            </Text>
                            <Text className="text-xs font-bold text-muted-foreground line-clamp-1">
                                2.4 miles away • {venue.location?.address || 'Location Area'}
                            </Text>
                        </View>
                        <View className="bg-accent/10 p-2 rounded-full transform rotate-[-45deg]">
                            <Ionicons name="paper-plane" size={16} color="#15803d" />
                        </View>
                    </TouchableOpacity>

                    {/* Specialties / Sports */}
                    <View className="mb-8 px-1">
                         <Text className="text-lg font-black text-foreground/90 mb-4 tracking-tight">Available For</Text>
                         <View className="flex-row gap-2 flex-wrap">
                            {venue.sports?.map((sport: string) => (
                                <Badge 
                                  key={sport} 
                                  label={sport.charAt(0).toUpperCase() + sport.slice(1)} 
                                  variant="secondary"
                                  className="h-10 px-5 rounded-2xl bg-muted/30 border-0"
                                  labelClasses="text-sm font-black tracking-tight text-foreground/80"
                                />
                            ))}
                         </View>
                    </View>

                    {/* Amenities */}
                    <View className="mb-8 px-1">
                        <Text className="text-lg font-black text-foreground/90 mb-4 tracking-tight">Amenities</Text>
                        <View className="flex-row justify-between">
                            <AmenityItem name="WiFi" icon="wifi" />
                            <AmenityItem name="Showers" icon="water" />
                            <AmenityItem name="Parking" icon="car" />
                            <AmenityItem name="Lockers" icon="lock-closed" />
                        </View>
                    </View>

                    {/* Description */}
                    <View className="mb-8 px-1">
                        <Text className="text-lg font-black text-foreground/90 mb-4 tracking-tight">Description</Text>
                        <Text className="text-sm font-bold text-muted-foreground leading-6">
                            Experience world-class {venue.sports?.[0] || 'sports'} on our FIFA-certified 5-a-side {venue.type || 'turf'}. Located in the heart of the city, we offer high-intensity lighting for night matches and premium drainage systems for rainy days. Perfect for friendly matches, professional training, or corporate events.
                            <Text className="text-accent font-black"> Read More</Text>
                        </Text>
                    </View>

                    {/* Ratings Section */}
                    <RatingsSummary 
                      rating={venue.rating || 4.8} 
                      totalReviews={120} 
                    />
                </View>
            </ScrollView>

            {/* Bottom Booking Bar */}
            <BookingBottomBar 
              price={`₹${venue.pricing?.basePrice || '40.00'}`} 
              onBookNow={() => router.push(`/booking/${id}` as any)}
            />
        </View>
    );
}
