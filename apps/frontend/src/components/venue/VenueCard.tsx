import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Venue } from '@/src/types/venue.types';

interface VenueCardProps {
  venue: Venue;
  onPress: () => void;
}

export const VenueCard: React.FC<VenueCardProps> = ({ venue, onPress }) => {
  return (
    <TouchableOpacity
      className="bg-card-bg rounded-xl mb-4 overflow-hidden border border-card-border shadow-md"
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: venue.images?.[0] || 'https://via.placeholder.com/300' }}
        className="w-full h-48 bg-muted-foreground/20"
        resizeMode="cover"
      />

      <View className="p-4">
        <View className="flex-row justify-between items-start mb-1">
          <Text className="flex-1 text-lg font-bold text-foreground mr-2" numberOfLines={1}>
            {venue.name}
          </Text>
          <View className="flex-row items-center bg-warning/20 px-2 py-1 rounded">
            <Ionicons name="star" size={16} color="var(--color-warning)" />
            <Text className="ml-1 text-sm font-semibold text-warning">{venue.rating.toFixed(1)}</Text>
          </View>
        </View>

        {venue.location?.address && (
          <View className="flex-row items-center mb-2">
            <Ionicons name="location-outline" size={14} color="var(--color-muted-foreground)" />
            <Text className="ml-1 text-sm text-muted-foreground flex-1" numberOfLines={1}>
              {venue.location.address}
            </Text>
          </View>
        )}

        {venue.sports && venue.sports.length > 0 && (
          <View className="flex-row flex-wrap items-center mb-2">
            {venue.sports.slice(0, 3).map((sport, index) => (
              <View key={index} className="bg-accent/10 px-2 py-1 rounded mr-2 mb-1">
                <Text className="text-xs text-accent font-medium">{sport}</Text>
              </View>
            ))}
            {venue.sports.length > 3 && (
              <Text className="text-xs text-muted-foreground font-medium">+{venue.sports.length - 3}</Text>
            )}
          </View>
        )}

        <View className="flex-row justify-between items-center mt-1 pt-2 border-t border-card-border">
          <Text className="text-xl font-bold text-accent">
            ₹{venue.pricing?.basePrice || 0}
            <Text className="text-sm font-normal text-muted-foreground">/hour</Text>
          </Text>
          <Ionicons name="chevron-forward" size={20} color="var(--color-accent)" />
        </View>
      </View>
    </TouchableOpacity>
  );
};
