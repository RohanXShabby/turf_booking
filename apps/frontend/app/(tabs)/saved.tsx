import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Venue } from '@/src/types/venue.types';

export default function SavedScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  // Using an empty array to show the empty state. 
  // Future implementation: fetch saved/favorite venues from the backend
  const [savedVenues, setSavedVenues] = useState<Venue[]>([]);

  return (
    <View className="flex-1 bg-background" style={{ paddingTop: insets.top }}>
      {/* Header */}
      <View className="px-6 py-4 flex-row justify-between items-center mb-2">
        <Text className="text-3xl font-black text-foreground">Saved</Text>
        <View className="bg-accent/10 px-3 py-1.5 rounded-full">
          <Text className="text-accent font-bold text-xs">{savedVenues.length} Arenas</Text>
        </View>
      </View>

      {/* Venues List or Empty State */}
      <FlatList
        data={savedVenues}
        keyExtractor={(item) => item._id || String(item._id)}
        contentContainerStyle={{ padding: 24, paddingBottom: 100, flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center pt-24">
            <View className="w-32 h-32 bg-accent/5 rounded-full items-center justify-center mb-6">
              <Ionicons name="heart-outline" size={64} color="#15803d" />
            </View>
            <Text className="text-2xl font-black text-foreground text-center mb-2">No Saved Arenas</Text>
            <Text className="text-muted-foreground text-center mx-10 leading-6">
              You haven't saved any venues yet. Tap the heart icon on a venue to save it for later.
            </Text>
            <TouchableOpacity
              className="mt-8 bg-accent px-8 py-4 rounded-full shadow-lg shadow-accent/30"
              onPress={() => router.push('/(tabs)')}
            >
              <Text className="text-white font-black text-base">Browse Arenas</Text>
            </TouchableOpacity>
          </View>
        }
        renderItem={({ item }: { item: any }) => (
          <TouchableOpacity
            className="bg-card-bg mb-6 rounded-[24px] shadow-sm border border-card-border overflow-hidden flex-row"
            activeOpacity={0.8}
            onPress={() => router.push(`/venue/${String(item._id || item.id)}` as any)}
          >
            <Image
              source={item.images?.[0] ? { uri: item.images[0] } : require('@/assets/images/football-turf-500x500.jpeg')}
              className="w-32 h-full"
              resizeMode="cover"
            />
            <View className="flex-1 p-4 justify-between">
              <View>
                <View className="flex-row justify-between items-start mb-1">
                  <Text className="text-lg font-black text-foreground flex-1 pr-2" numberOfLines={1}>{item.name}</Text>
                  <Ionicons name="heart" size={20} color="#ef4444" />
                </View>
                <Text className="text-xs text-muted-foreground" numberOfLines={1}>
                  <Ionicons name="location-outline" size={10} /> {item.location?.address}
                </Text>
              </View>
              <View className="flex-row justify-between items-center mt-3">
                <Text className="text-base font-black text-accent">₹{item.pricing?.basePrice}<Text className="text-xs font-medium text-muted-foreground">/hr</Text></Text>
                <View className="flex-row items-center bg-black/5 px-2 py-1 rounded-md">
                  <Ionicons name="star" size={12} color="#fbbf24" />
                  <Text className="ml-1 text-xs font-bold text-foreground">{item.rating || '4.8'}</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
