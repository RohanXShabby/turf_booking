import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { venueService } from '../../services/venue.service';
import { Venue } from '../../types/venue.types';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { formatCurrency } from '../../utils/format';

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
    <View className="flex-1 bg-gray-50">
      <FlatList
        data={venues}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity className="bg-white m-2 rounded-lg shadow-sm">
            {item.images && item.images.length > 0 && (
              <Image
                source={{ uri: item.images[0] }}
                className="w-full h-48 rounded-t-lg"
                resizeMode="cover"
              />
            )}
            <View className="p-4">
              <Text className="text-xl font-bold mb-2">{item.name}</Text>
              <Text className="text-gray-600 mb-2">{item.location.address}</Text>
              <View className="flex-row justify-between items-center">
                <Text className="text-lg font-semibold text-blue-600">
                  {formatCurrency(item.pricing.basePrice)}
                </Text>
                <View className="flex-row items-center">
                  <Text className="text-yellow-500">★</Text>
                  <Text className="ml-1">{item.rating.toFixed(1)}</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View className="items-center justify-center py-20">
            <Text className="text-gray-500">No venues found</Text>
          </View>
        }
      />
    </View>
  );
};
