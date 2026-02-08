import { useAuth } from '@/src/context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import Feather from '@expo/vector-icons/Feather';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { venueService } from '@/src/services/venue.service';
import { statusService } from '@/src/services/status.service';
import { Image } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [text, setText] = useState('');
  const [backendStatus, setBackendStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [venues, setVenues] = useState<any[]>([]);

  useEffect(() => {
    checkBackend();
    loadVenues();
  }, []);

  const checkBackend = async () => {
    try {
      const health = await statusService.getHealth();
      if (health.status === 'OK') {
        setBackendStatus('online');
      } else {
        setBackendStatus('offline');
      }
    } catch (error) {
      console.error('Backend check failed:', error);
      setBackendStatus('offline');
    }
  };

  const loadVenues = async () => {
    try {
      const response = await venueService.getVenues();
      if (response.success) {
        setVenues(response.data);
      }
    } catch (error) {
      console.error('Error loading venues:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await checkBackend();
    await loadVenues();
    setRefreshing(false);
  };

  return (
    <ScrollView
      className="flex-1 bg-background"
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {/* Header */}
      <View className="bg-muted-foreground text-background pt-8 pb-6 px-6">
        <View className="flex-row justify-between items-center mb-4">
          <View>
            <Text className="text-sm ">
              Welcome back,
            </Text>
            <Text className="text-2xl font-bold ">
              Hi! Rohan
            </Text>
            <View className="flex-row items-center mt-1">
              <View
                className={`w-2 h-2 rounded-full mr-2 ${backendStatus === 'online' ? 'bg-green-500' :
                  backendStatus === 'offline' ? 'bg-red-500' : 'bg-yellow-500'
                  }`}
              />
              <Text className="text-xs opacity-70">
                Backend {backendStatus}
              </Text>
            </View>
          </View>
          <TouchableOpacity className='flex-row gap-2' onPress={() => router.push('/')}>
            <Feather name="heart" size={24} />
            <Feather name="bell" size={24} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="my-2">
          <Text className="relative text-foreground mb-2 font-medium">Search Turfs</Text>
          <View className="relative h-12">
            <Ionicons name="search" size={20} color="var(--color-background)" className="absolute left-3 top-1/2 -translate-y-1/2 z-20" />
            <TextInput
              className=" border border-card-border rounded-lg px-4 pl-12 bg-card-bg text-foreground h-full"
              placeholder="Enter city or turf name..."
              placeholderTextColor="#9ca3af"
              onChangeText={newText => setText(newText)}
              defaultValue={text}
            />
          </View>
        </View>
      </View>

      {/* Offer Card  */}

      {/* Venues Section */}
      <View className="px-6 py-4">
        <Text className="text-xl font-bold mb-4">Recommended Venues</Text>
        {venues.map((venue) => (
          <TouchableOpacity
            key={venue.id}
            className="bg-card-bg rounded-xl overflow-hidden mb-4 border border-card-border"
            onPress={() => router.push(`/venue/${String(venue.id)}` as any)}
          >
            <Image
              source={{ uri: venue.images[0] }}
              className="w-full h-40"
              resizeMode="cover"
            />
            <View className="p-4">
              <View className="flex-row justify-between items-center mb-1">
                <Text className="text-lg font-bold">{venue.name}</Text>
                <View className="flex-row items-center">
                  <Ionicons name="star" size={16} color="#fbbf24" />
                  <Text className="ml-1 font-medium">{venue.rating}</Text>
                </View>
              </View>
              <Text className="text-muted-foreground mb-2">{venue.location.address}</Text>
              <View className="flex-row justify-between items-center">
                <View className="flex-row gap-2">
                  {venue.sports.map((sport: string) => (
                    <View key={sport} className="bg-muted px-2 py-1 rounded">
                      <Text className="text-xs">{sport}</Text>
                    </View>
                  ))}
                </View>
                <Text className="text-primary font-bold">₹{venue.pricing.basePrice}/hr</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
        {venues.length === 0 && (
          <Text className="text-center opacity-50 my-10">No venues found.</Text>
        )}
      </View>
    </ScrollView>
  );
}


