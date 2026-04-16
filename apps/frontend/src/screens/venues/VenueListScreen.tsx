import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { venueService } from '../../services/venue.service';
import { Venue } from '../../types/venue.types';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { formatCurrency } from '../../utils/format';
import { Ionicons } from '@expo/vector-icons';

export const VenueListScreen: React.FC = () => {
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadVenues();
  }, []);

  const loadVenues = async () => {
    try {
      const response = await venueService.getVenues();
      setVenues(response.data || []);
    } catch (error) {
      console.error('Error loading venues:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading venues..." />;
  }

  return (
    <View className="flex-1 bg-background">
      <FlatList
        data={venues}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            className="bg-card-bg mb-6 rounded-[32px] shadow-xl shadow-black/5 border border-card-border overflow-hidden"
            activeOpacity={0.9}
          >
            <View className="relative">
              <Image
                source={item.images?.[0] ? { uri: item.images[0] } : require('@/assets/images/empty-stadium-field-football.jpg')}
                className="w-full h-56"
                resizeMode="cover"
              />
              <View className="absolute right-4 bottom-4 bg-accent px-4 py-2 rounded-2xl shadow-lg">
                <Text className="text-white font-black text-lg">
                  {formatCurrency(item.pricing.basePrice)}/hr
                </Text>
              </View>
              <View className="absolute left-4 top-4 bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 flex-row items-center">
                <Text className="text-yellow-400">★</Text>
                <Text className="ml-1 text-white font-bold">{item.rating?.toFixed(1) || '4.8'}</Text>
              </View>
            </View>
            <View className="p-6">
              <Text className="text-2xl font-black text-foreground mb-2">{item.name}</Text>
              <View className="flex-row items-center mb-4">
                <Ionicons name="location-outline" size={16} color="#64748b" />
                <Text className="text-sm text-muted-foreground ml-1" numberOfLines={1}>{item.location.address}</Text>
              </View>

              <View className="flex-row justify-between items-center pt-4 border-t border-card-border/50">
                <View className="flex-row gap-2">
                  <View className="bg-accent/5 px-3 py-1.5 rounded-xl">
                    <Text className="text-xs font-black text-accent uppercase">Verified</Text>
                  </View>
                  <View className="bg-accent/5 px-3 py-1.5 rounded-xl">
                    <Text className="text-xs font-black text-accent uppercase">{item.type || 'Turf'}</Text>
                  </View>
                </View>
                <TouchableOpacity className="bg-accent/10 p-3 rounded-2xl">
                  <Ionicons name="arrow-forward" size={20} color="#15803d" />
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View className="items-center justify-center py-20">
            <Ionicons name="search-outline" size={64} color="#94a3b8" />
            <Text className="text-muted-foreground font-black mt-4 text-lg">No venues found</Text>
          </View>
        }
      />
    </View>
  );
};
