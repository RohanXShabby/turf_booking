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
      <View className="bg-muted-foreground text-background pt-8 pb-4 px-6">
        <View className="flex-row justify-between items-start mb-4">
          <View>
            <Text className="text-xs text-accent font-medium">CURRENT LOCATION</Text>
            <Text className="text-2xl font-bold mt-1">London, UK</Text>
          </View>
          <TouchableOpacity className="w-10 h-10 rounded-full bg-white/60 items-center justify-center shadow" onPress={() => { }}>
            <Feather name="bell" size={18} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="my-2">
          <View className="relative h-12">
            <Ionicons name="search" size={20} color="var(--color-background)" className="absolute left-3 top-1/2 -translate-y-1/2 z-20" />
            <TextInput
              className=" border border-card-border rounded-lg px-4 pl-12 bg-card-bg text-foreground h-full"
              placeholder="Search for turfs, courts, or arenas"
              placeholderTextColor="#9ca3af"
              onChangeText={newText => setText(newText)}
              defaultValue={text}
            />
          </View>
        </View>

        {/* Category pills */}
        <View className="flex-row gap-3 mt-3">
          <TouchableOpacity className="px-4 py-2 rounded-full bg-primary">
            <Text className="text-primary-foreground font-medium">Football</Text>
          </TouchableOpacity>
          <TouchableOpacity className="px-4 py-2 rounded-full bg-card-bg border border-card-border">
            <Text className="text-foreground">Cricket</Text>
          </TouchableOpacity>
          <TouchableOpacity className="px-4 py-2 rounded-full bg-card-bg border border-card-border">
            <Text className="text-foreground">Basketball</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Trending Section */}
      <View className="px-6 py-4">
        <View className="flex-row justify-between items-center mb-3">
          <Text className="text-xl font-bold">Trending Near You</Text>
          <TouchableOpacity onPress={() => { }}>
            <Text className="text-primary">See All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
          {(venues.slice(0, 4)).map((v) => (
            <TouchableOpacity
              key={v.id}
              className="w-72 mr-4 bg-card-bg rounded-xl overflow-hidden border border-card-border"
              onPress={() => router.push(`/venue/${String(v.id)}` as any)}
            >
              <View className="relative">
                <Image source={{ uri: v.images?.[0] }} className="w-full h-40" resizeMode="cover" />
                <View className="absolute right-3 top-3 bg-white px-2 py-1 rounded-full flex-row items-center shadow">
                  <Ionicons name="star" size={14} color="#fbbf24" />
                  <Text className="ml-1 text-sm font-semibold">{v.rating}</Text>
                </View>
              </View>
              <View className="p-4">
                <Text className="text-lg font-bold mb-1">{v.name}</Text>
                <View className="flex-row items-center text-muted-foreground">
                  <Text className="text-sm text-muted-foreground">{v.location?.distance ?? '1.2 km'} • {v.location?.city ?? 'North London'}</Text>
                </View>
                <Text className="text-primary font-bold mt-2">${v.pricing?.basePrice ?? 25}/hr</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* New Arenas */}
        <Text className="text-xl font-bold mb-3">New Arenas</Text>
        {(venues.slice(4)).map((v) => (
          <TouchableOpacity key={v.id} className="flex-row items-center bg-card-bg rounded-lg p-3 mb-3 border border-card-border" onPress={() => router.push(`/venue/${String(v.id)}` as any)}>
            <Image source={{ uri: v.images?.[0] }} className="w-20 h-16 rounded-lg mr-4" resizeMode="cover" />
            <View className="flex-1">
              <View className="flex-row justify-between items-center">
                <Text className="font-bold text-base">{v.name}</Text>
                <View className="bg-primary/10 px-2 py-1 rounded-full">
                  <Text className="text-xs text-accent">NEW</Text>
                </View>
              </View>
              <Text className="text-sm text-muted-foreground">{v.location?.city ?? 'South Kensington'} • {v.location?.distance ?? '5.0 km'}</Text>
              <View className="flex-row justify-between items-center mt-2">
                <Text className="font-bold text-primary">${v.pricing?.basePrice ?? 20}/hr</Text>
                <View className="flex-row items-center">
                  <Text className="text-sm text-accent">Verified</Text>
                </View>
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


