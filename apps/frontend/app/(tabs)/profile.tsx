import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/src/context/AuthContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { UserRole } from '@/src/config/constants';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const insets = useSafeAreaInsets();

  const handleLogout = async () => {
    await logout();
    router.replace('/(auth)/login');
  };

  const menuItems = [
    {
      icon: 'person-outline',
      title: 'Edit Profile',
      onPress: () => router.push('/profile/edit'),
    },
    {
      icon: 'calendar-outline',
      title: 'My Bookings',
      onPress: () => router.push('/(tabs)/bookings'),
    },
    {
      icon: 'people-outline',
      title: 'Group Matches',
      onPress: () => router.push('/group-matches'),
    },
    {
      icon: 'heart-outline',
      title: 'Saved',
      onPress: () => router.push('/(tabs)/saved'),
    },
    {
      icon: 'notifications-outline',
      title: 'Notifications',
      onPress: () => router.push('/notifications'),
    },
    {
      icon: 'settings-outline',
      title: 'Settings',
      onPress: () => router.push('/settings'),
    },
    {
      icon: 'help-circle-outline',
      title: 'Help & Support',
      onPress: () => router.push('/help'),
    },
  ];

  // Owner/Admin specific menu items
  if (user?.role === UserRole.TURF_OWNER) {
    menuItems.push({
      icon: 'business-outline',
      title: 'My Venues',
      onPress: () => router.push('/owner/venues'),
    });
  }

  if (user?.role === UserRole.ADMIN || user?.role === UserRole.SUB_ADMIN) {
    menuItems.push({
      icon: 'shield-outline',
      title: 'Admin Dashboard',
      onPress: () => router.push('/admin/dashboard'),
    });
  }

  // Split menu items for groups
  const firstGroup = menuItems.slice(0, 4);
  const secondGroup = menuItems.slice(4);

  return (
    <View className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Profile Header */}
        <View 
          className="bg-accent rounded-b-[40px] shadow-2xl pb-10 px-6 items-center"
          style={{ paddingTop: Math.max(insets.top + 20, 60) }}
        >
          <TouchableOpacity 
            onPress={() => router.push('/profile/edit')}
            className="w-28 h-28 rounded-full bg-white items-center justify-center mb-4 shadow-xl shadow-black/30 border-4 border-white/20"
          >
            {user?.avatar ? (
              <Image
                source={{ uri: user.avatar }}
                style={{ width: '100%', height: '100%', borderRadius: 999 }}
                resizeMode="cover"
              />
            ) : (
              <Ionicons name="person" size={56} color="#15803d" />
            )}
            <View className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg">
                <Ionicons name="camera" size={16} color="#15803d" />
            </View>
          </TouchableOpacity>

          <Text className="text-3xl font-black text-white mb-1 tracking-tight">
            {user?.name || 'Guest User'}
          </Text>
          <Text className="text-base text-white/80 font-bold mb-4">
            {user?.email || 'guest@turf.com'}
          </Text>
          
          {user?.role && (
            <View className="bg-white/20 px-4 py-1.5 rounded-full border border-white/30 backdrop-blur-md">
              <Text className="text-white text-xs font-black uppercase tracking-widest">
                {user.role.replace('_', ' ')}
              </Text>
            </View>
          )}
        </View>

        {/* Menu Items Container */}
        <View className="px-6 -mt-6">
          <View className="bg-card-bg rounded-[32px] p-2 shadow-sm border border-card-border mb-6">
            {firstGroup.map((item, index) => (
              <View key={index}>
                <TouchableOpacity
                  className="flex-row items-center p-4 active:bg-black/5 rounded-2xl"
                  onPress={item.onPress}
                >
                  <View className="w-12 h-12 rounded-full bg-accent/5 items-center justify-center mr-4">
                    <Ionicons name={item.icon as any} size={22} color="#15803d" />
                  </View>
                  <Text className="flex-1 text-lg font-black text-foreground">
                    {item.title}
                  </Text>
                  <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
                </TouchableOpacity>
                {index < firstGroup.length - 1 && <View className="h-px bg-card-border/50 mx-4" />}
              </View>
            ))}
          </View>

          <View className="bg-card-bg rounded-[32px] p-2 shadow-sm border border-card-border">
            {secondGroup.map((item, index) => (
              <View key={index}>
                <TouchableOpacity
                  className="flex-row items-center p-4 active:bg-black/5 rounded-2xl"
                  onPress={item.onPress}
                >
                  <View className="w-12 h-12 rounded-full bg-slate-100 items-center justify-center mr-4">
                    <Ionicons name={item.icon as any} size={22} color="#64748b" />
                  </View>
                  <Text className="flex-1 text-lg font-black text-foreground">
                    {item.title}
                  </Text>
                  <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
                </TouchableOpacity>
                {index < secondGroup.length - 1 && <View className="h-px bg-card-border/50 mx-4" />}
              </View>
            ))}
          </View>

          {/* Logout Button */}
          <TouchableOpacity 
            className="mt-8 bg-red-50 p-5 rounded-[24px] border border-red-100 flex-row items-center justify-center shadow-sm"
            onPress={handleLogout}
          >
            <Ionicons name="log-out-outline" size={24} color="#ef4444" />
            <Text className="text-red-500 font-black text-lg ml-2">Log Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
