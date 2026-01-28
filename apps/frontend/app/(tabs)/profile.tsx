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
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '@/src/config/theme';
import { Button } from '@/src/components/common/Button';
import { UserRole } from '@/src/config/constants';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();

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
      title: 'Favorites',
      onPress: () => router.push('/favorites'),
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

  return (
    <ScrollView style={{ flex: 1, backgroundColor: COLORS.surface }}>
      {/* Profile Header */}
      <View
        style={{
          backgroundColor: COLORS.primary,
          paddingTop: SPACING.xxl,
          paddingBottom: SPACING.xl,
          paddingHorizontal: SPACING.lg,
          alignItems: 'center',
        }}
      >
        <TouchableOpacity onPress={() => router.push('/profile/edit')}>
          <View
            style={{
              width: 100,
              height: 100,
              borderRadius: 50,
              backgroundColor: COLORS.white,
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: SPACING.md,
              ...SHADOWS.lg,
            }}
          >
            {user?.avatar ? (
              <Image
                source={{ uri: user.avatar }}
                style={{ width: 100, height: 100, borderRadius: 50 }}
              />
            ) : (
              <Ionicons name="person" size={50} color={COLORS.primary} />
            )}
          </View>
        </TouchableOpacity>

        <Text style={{ fontSize: 24, fontWeight: 'bold', color: COLORS.white, marginBottom: SPACING.xs }}>
          {user?.name || 'Guest'}
        </Text>
        <Text style={{ fontSize: 16, color: COLORS.white, opacity: 0.9 }}>
          {user?.email}
        </Text>
        {user?.role && (
          <View
            style={{
              backgroundColor: COLORS.white + '30',
              paddingHorizontal: SPACING.md,
              paddingVertical: SPACING.xs,
              borderRadius: BORDER_RADIUS.full,
              marginTop: SPACING.sm,
            }}
          >
            <Text style={{ color: COLORS.white, fontSize: 12, fontWeight: '600', textTransform: 'capitalize' }}>
              {user.role.replace('_', ' ')}
            </Text>
          </View>
        )}
      </View>

      {/* Menu Items */}
      <View style={{ padding: SPACING.lg }}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: COLORS.white,
              padding: SPACING.md,
              borderRadius: BORDER_RADIUS.md,
              marginBottom: SPACING.sm,
              ...SHADOWS.sm,
            }}
            onPress={item.onPress}
          >
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: COLORS.primaryLight,
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: SPACING.md,
              }}
            >
              <Ionicons name={item.icon as any} size={20} color={COLORS.primary} />
            </View>
            <Text style={{ flex: 1, fontSize: 16, color: COLORS.text, fontWeight: '500' }}>
              {item.title}
            </Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.gray400} />
          </TouchableOpacity>
        ))}

        {/* Logout Button */}
        <View style={{ marginTop: SPACING.xl }}>
          <Button
            title="Logout"
            onPress={handleLogout}
            variant="outline"
            textStyle={{ color: COLORS.error }}
            style={{ borderColor: COLORS.error }}
          />
        </View>
      </View>
    </ScrollView>
  );
}
