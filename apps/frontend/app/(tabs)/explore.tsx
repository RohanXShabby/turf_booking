import { VenueCard } from '@/src/components/venue/VenueCard';
import { BORDER_RADIUS, COLORS, SPACING } from '@/src/config/theme';
import { Venue } from '@/src/types/venue.types';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ExploreScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.surface }}>
      {/* Search Bar */}
      <View
        style={{
          backgroundColor: COLORS.primary,
          padding: SPACING.lg,
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: COLORS.white,
            borderRadius: BORDER_RADIUS.lg,
            paddingHorizontal: SPACING.md,
          }}
        >
          <Ionicons name="search" size={20} color={COLORS.gray500} />
          <TextInput
            style={{
              flex: 1,
              paddingVertical: SPACING.md,
              marginLeft: SPACING.sm,
              fontSize: 16,
              color: COLORS.text,
            }}
            placeholder="Search venues..."
            placeholderTextColor={COLORS.gray400}
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => { }}
            >
              <Ionicons name="close-circle" size={20} color={COLORS.gray500} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filter Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{
          paddingVertical: SPACING.md,
          paddingHorizontal: SPACING.md,
          backgroundColor: COLORS.white,
          borderBottomWidth: 1,
          borderBottomColor: COLORS.border,
        }}
        contentContainerStyle={{ paddingRight: SPACING.md }}
      >
        <TouchableOpacity
          style={{
            backgroundColor: COLORS.primaryLight,
            paddingHorizontal: SPACING.md,
            paddingVertical: SPACING.sm,
            borderRadius: BORDER_RADIUS.full,
            marginRight: SPACING.sm,
          }}
        >
          <Text style={{ color: COLORS.primary, fontWeight: '600', fontSize: 14 }}>
            All
          </Text>
        </TouchableOpacity>
        {/* Add more filter chips */}
      </ScrollView>

      {/* Venues List */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: SPACING.lg }}
        refreshControl={<RefreshControl refreshing={refreshing} />}
      >
        {venues.length === 0 ? (
          <View style={{ padding: SPACING.xxl, alignItems: 'center' }}>
            <Ionicons name="location-outline" size={64} color={COLORS.gray300} />
            <Text style={{ marginTop: SPACING.md, color: COLORS.textSecondary, fontSize: 16 }}>
              No venues found
            </Text>
            <Text style={{ marginTop: SPACING.xs, color: COLORS.textLight, fontSize: 14 }}>
              Try adjusting your search
            </Text>
          </View>
        ) : (
          venues.map((venue) => (
            <VenueCard
              key={venue._id}
              venue={venue}
              onPress={() => router.push(`/`)}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}
