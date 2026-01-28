import { useAuth } from '@/src/context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import Feather from '@expo/vector-icons/Feather';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [text, setText] = useState('');

  useEffect(() => {
    loadVenues();
  }, []);

  const loadVenues = async () => {
    console.log("Loading venues...");
  };

  const onRefresh = async () => {
    setRefreshing(true);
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
    </ScrollView>
  );
}


