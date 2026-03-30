import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const PlaceholderScreen = ({ title }: { title: string }) => {
  const router = useRouter();
  return (
    <View className="flex-1 bg-background">
      <View className="flex-row items-center px-6 pt-14 pb-6 bg-card-bg border-b border-card-border">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="arrow-back" size={24} className="text-foreground" />
        </TouchableOpacity>
        <Text className="text-2xl font-bold text-foreground">{title}</Text>
      </View>
      <View className="flex-1 justify-center items-center px-10">
        <View className="w-20 h-20 rounded-full bg-accent/10 items-center justify-center mb-6">
            <Ionicons name="notifications-outline" size={40} className="text-accent" />
        </View>
        <Text className="text-xl font-bold text-foreground text-center mb-2">{title} is Coming Soon!</Text>
        <Text className="text-muted-foreground text-center">We're working hard to bring you the best experience. Stay tuned!</Text>
        <TouchableOpacity 
            onPress={() => router.back()}
            className="mt-8 bg-accent/10 border border-accent rounded-2xl px-8 py-3"
        >
            <Text className="text-accent font-bold">Go Back</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default function NotificationsScreen() { return <PlaceholderScreen title="Notifications" />; }
