import { useAuth } from '@/src/context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import Feather from '@expo/vector-icons/Feather';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { venueService } from '@/src/services/venue.service';
import { statusService } from '@/src/services/status.service';
import { Image } from 'react-native';
import * as Location from 'expo-location';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  const [refreshing, setRefreshing] = useState(false);
  const [text, setText] = useState('');
  const [backendStatus, setBackendStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [venues, setVenues] = useState<any[]>([]);
  const [locationName, setLocationName] = useState('Fetching...   ');

  useEffect(() => {
    checkBackend();
    loadVenues();
    getUserLocation();
  }, []);

  const getUserLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocationName('Location Access Denied');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      let addressArray = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      if (addressArray.length > 0) {
        const address = addressArray[0];
        setLocationName(`${address.city || address.district || address.subregion || 'Unknown'}, ${address.isoCountryCode || ''}`);
      } else {
        setLocationName('Location Not Found');
      }
    } catch (error) {
      console.error('Error fetching location:', error);
      setLocationName('Error getting location');
    }
  };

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
      showsVerticalScrollIndicator={false}
    >
      {/* Premium Header with Wave/Sporty vibe */}
      <View
        className="bg-accent pb-8 px-6 rounded-b-[40px] shadow-2xl"
        style={{ paddingTop: Math.max(insets.top + 16, 40) }}
      >
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <View className="flex-row items-center mb-1">
              <Ionicons name="location" size={14} color="rgba(255,255,255,0.8)" />
              <Text className="text-[10px] text-white/80 font-bold tracking-widest ml-1 uppercase">Current Location</Text>
            </View>
            <Text className="text-2xl font-black text-white">{locationName}</Text>
          </View>
          <TouchableOpacity
            className="w-12 h-12 rounded-2xl bg-white/20 items-center justify-center border border-white/30 backdrop-blur-md"
            onPress={() => { }}
          >
            <Feather name="bell" size={20} color="white" />
            <View className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-accent" />
          </TouchableOpacity>
        </View>

        {/* Floating Search Bar */}
        <View className="relative h-14 shadow-lg">
          <Ionicons name="search" size={20} color="rgba(0,0,0,0.5)" className="absolute left-4 top-1/2 -translate-y-1/2 z-20" />
          <TextInput
            className="w-full h-full rounded-2xl px-12 bg-white text-foreground font-medium"
            placeholder="Search playgrounds, turfs..."
            placeholderTextColor="#94a3b8"
            onChangeText={newText => setText(newText)}
            defaultValue={text}
          />
          <TouchableOpacity className="absolute right-4 top-1/2 -translate-y-1/2 bg-accent/10 p-2 rounded-lg">
            <Ionicons name="options-outline" size={20} color="#15803d" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Categories - Horizontal Scroll */}
      <View className="mt-8 px-6">
        <Text className="text-lg font-black text-foreground mb-4">Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
          {[
            { name: 'Football', icon: 'football' },
            { name: 'Cricket', icon: 'baseball' },
            { name: 'Basketball', icon: 'basketball' },
            { name: 'Tennis', icon: 'tennisball' },
            { name: 'Badminton', icon: 'fitness' }
          ].map((cat, i) => (
            <TouchableOpacity
              key={cat.name}
              className={`mr-4 items-center justify-center px-6 py-4 rounded-3xl border ${i === 0 ? 'bg-accent border-accent shadow-lg shadow-accent/30' : 'bg-card-bg border-card-border'}`}
            >
              <Ionicons name={cat.icon as any} size={24} color={i === 0 ? 'white' : '#15803d'} />
              <Text className={`mt-2 font-bold text-xs ${i === 0 ? 'text-white' : 'text-foreground'}`}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Trending Section */}
      <View className="mt-8 px-6 pb-8">
        <View className="flex-row justify-between items-end mb-5">
          <View>
            <Text className="text-2xl font-black text-foreground">Trending Now</Text>
            <Text className="text-sm text-muted-foreground mt-1">Hottest venues this week</Text>
          </View>
          <TouchableOpacity onPress={() => { }}>
            <Text className="text-accent font-bold">See all</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {venues.length > 0 ? (
            venues.slice(0, 4).map((v) => (
              <TouchableOpacity
                key={v.id || v._id}
                className="w-[280px] mr-6 bg-card-bg rounded-[32px] overflow-hidden shadow-xl shadow-black/5 border border-card-border"
                onPress={() => router.push(`/venue/${String(v.id || v._id)}` as any)}
              >
                <View className="relative">
                  <Image
                    source={v.images?.[0] ? { uri: v.images[0] } : require('@/assets/images/football-turf-500x500.jpeg')}
                    className="w-full h-48"
                    resizeMode="cover"
                  />
                  <View className="absolute left-4 top-4 bg-black/40 px-3 py-1.5 rounded-full border border-white/20 backdrop-blur-md flex-row items-center">
                    <Ionicons name="star" size={14} color="#fbbf24" />
                    <Text className="ml-1 text-xs font-black text-white">{v.rating || '4.8'}</Text>
                  </View>
                  <View className="absolute right-4 bottom-4 bg-accent px-3 py-1.5 rounded-xl shadow-lg">
                    <Text className="text-white font-black text-sm">₹{v.pricing?.basePrice || '25'}/hr</Text>
                  </View>
                </View>
                <View className="p-5">
                  <Text className="text-xl font-bold text-foreground mb-1" numberOfLines={1}>{v.name}</Text>
                  <View className="flex-row items-center">
                    <Ionicons name="location-outline" size={14} color="#64748b" />
                    <Text className="text-sm text-muted-foreground ml-1" numberOfLines={1}>
                      {v.location?.distance || '1.2 km'} • {v.location?.address || 'London'}
                    </Text>
                  </View>
                  <View className="flex-row mt-4 gap-2">
                    <View className="px-2 py-1 bg-accent/5 rounded-lg">
                      <Text className="text-[10px] text-accent font-bold">Safe</Text>
                    </View>
                    <View className="px-2 py-1 bg-accent/5 rounded-lg">
                      <Text className="text-[10px] text-accent font-bold">Verified</Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View className="w-[280px] h-64 bg-accent/5 rounded-3xl items-center justify-center border border-dashed border-accent/20">
              <Text className="text-accent/50 font-bold">No venues available</Text>
            </View>
          )}
        </ScrollView>

        {/* New Arenas Section */}
        <View className="mt-10">
          <Text className="text-2xl font-black text-foreground mb-5">Newly Integrated</Text>
          {venues.slice(4).map((v) => (
            <TouchableOpacity
              key={v.id || v._id}
              className="flex-row items-center bg-card-bg rounded-[24px] p-4 mb-4 shadow-sm border border-card-border"
              onPress={() => router.push(`/venue/${String(v.id || v._id)}` as any)}
            >
              <Image
                source={v.images?.[0] ? { uri: v.images[0] } : require('@/assets/images/multisport-turf.jpg')}
                className="w-24 h-24 rounded-2xl mr-4"
                resizeMode="cover"
              />
              <View className="flex-1 justify-between py-1">
                <View>
                  <View className="flex-row justify-between items-start">
                    <Text className="font-bold text-lg text-foreground flex-1 pr-2" numberOfLines={1}>{v.name}</Text>
                    <View className="bg-accent/10 px-2 py-1 rounded-lg">
                      <Text className="text-[10px] text-accent font-black">NEW</Text>
                    </View>
                  </View>
                  <Text className="text-xs text-muted-foreground mt-1" numberOfLines={1}>
                    <Ionicons name="navigate-outline" size={10} /> {v.location?.address || 'Near you'}
                  </Text>
                </View>
                <View className="flex-row justify-between items-center mt-3">
                  <Text className="text-lg font-black text-accent">₹{v.pricing?.basePrice || '20'}<Text className="text-xs font-medium text-muted-foreground">/hr</Text></Text>
                  <View className="w-8 h-8 rounded-full bg-accent/5 items-center justify-center">
                    <Ionicons name="arrow-forward" size={16} color="#15803d" />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}


