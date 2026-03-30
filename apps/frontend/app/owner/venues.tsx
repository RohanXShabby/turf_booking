import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function OwnerVenuesScreen() {
  const router = useRouter();

  const venues = [
    { id: '1', name: 'Elite Sports Arena', status: 'active', bookings: 12 },
    { id: '2', name: 'Grand Stadium', status: 'active', bookings: 8 },
    { id: '3', name: 'Victory Play Ground', status: 'inactive', bookings: 0 },
  ];

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="flex-row items-center justify-between px-6 pt-14 pb-6 bg-card-bg border-b border-card-border">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="arrow-back" size={24} className="text-foreground" />
        </TouchableOpacity>
        <Text className="text-2xl font-bold text-foreground flex-1">My Venues</Text>
        <TouchableOpacity className="w-10 h-10 rounded-full bg-accent/10 items-center justify-center">
          <Ionicons name="add" size={24} className="text-accent" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={venues}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 24 }}
        renderItem={({ item }) => (
          <TouchableOpacity 
            className="bg-card-bg p-6 rounded-3xl mb-4 border border-card-border shadow-sm flex-row items-center"
            onPress={() => router.push(`/venue/${item.id}`)}
          >
            <View className="flex-1">
              <Text className="text-xl font-bold text-foreground mb-1">{item.name}</Text>
              <View className={`px-2 py-1 rounded-lg self-start ${item.status === 'active' ? 'bg-success/10' : 'bg-error/10'}`}>
                <Text className={`text-[10px] font-bold uppercase ${item.status === 'active' ? 'text-success' : 'text-error'}`}>
                  {item.status}
                </Text>
              </View>
              <View className="flex-row items-center mt-3">
                <Ionicons name="calendar-outline" size={14} className="text-muted-foreground mr-1" />
                <Text className="text-xs text-muted-foreground">{item.bookings} Bookings today</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} className="text-muted-foreground ml-2" />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
