import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function AdminDashboardScreen() {
  const router = useRouter();

  const stats = [
    { title: 'Total Bookings', value: '1,234', icon: 'calendar', color: 'accent' },
    { title: 'Total Revenue', value: '₹45k', icon: 'cash', color: 'success' },
    { title: 'New Users', value: '89', icon: 'people', color: 'info' },
    { title: 'Active Arenas', value: '24', icon: 'football', color: 'warning' },
  ];

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="flex-row items-center px-6 pt-14 pb-6 bg-card-bg border-b border-card-border">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="arrow-back" size={24} className="text-foreground" />
        </TouchableOpacity>
        <Text className="text-2xl font-bold text-foreground">Admin Dashboard</Text>
      </View>

      <ScrollView className="flex-1 px-6 pt-6">
        {/* Stats Grid */}
        <View className="flex-row flex-wrap justify-between">
          {stats.map((stat, i) => (
            <View key={i} className="w-[48%] bg-card-bg p-5 rounded-2xl mb-4 border border-card-border shadow-sm">
              <View className={`w-10 h-10 rounded-full items-center justify-center mb-3 bg-${stat.color}/10`}>
                <Ionicons name={stat.icon as any} size={20} className={`text-${stat.color}`} />
              </View>
              <Text className="text-xl font-bold text-foreground">{stat.value}</Text>
              <Text className="text-xs text-muted-foreground mt-1">{stat.title}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <Text className="text-lg font-bold text-foreground mb-4 mt-4">Quick Actions</Text>
        <View className="flex-row flex-wrap justify-between">
            {['Users', 'Arenas', 'Payments', 'Reports'].map((action, i) => (
                <TouchableOpacity key={i} className="w-[48%] bg-card-bg p-6 rounded-2xl mb-4 items-center border border-card-border shadow-sm">
                    <Ionicons name="settings-outline" size={24} className="text-accent mb-2" />
                    <Text className="text-foreground font-semibold">{action}</Text>
                </TouchableOpacity>
            ))}
        </View>

        <Text className="text-lg font-bold text-foreground mb-4 mt-2">Recent Activity</Text>
        <View className="bg-card-bg rounded-2xl border border-card-border shadow-sm mb-10 overflow-hidden">
            {[1, 2, 3].map((item, i) => (
                <View key={i} className={`p-4 flex-row items-center ${i < 2 ? 'border-b border-card-border' : ''}`}>
                    <View className="w-10 h-10 rounded-full bg-accent/10 items-center justify-center mr-4">
                        <Ionicons name="notifications-outline" size={20} className="text-accent" />
                    </View>
                    <View className="flex-1">
                        <Text className="text-foreground font-medium">New turf added in Mumbai</Text>
                        <Text className="text-muted-foreground text-xs">2 minutes ago</Text>
                    </View>
                </View>
            ))}
        </View>
      </ScrollView>

      {/* Footer Hint */}
      <View className="p-6 items-center">
          <Text className="text-muted-foreground text-center text-xs italic">
            For advanced administrative tasks, please use the Web Admin Portal.
          </Text>
      </View>
    </View>
  );
}
