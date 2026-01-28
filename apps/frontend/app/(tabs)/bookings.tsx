import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { bookingService } from '@/src/services/booking.service';
import { Booking } from '@/src/types/booking.types';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '@/src/config/theme';
import { LoadingSpinner } from '@/src/components/common/LoadingSpinner';
import { BookingStatus } from '@/src/config/constants';

export default function BookingsScreen() {
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');



  return (
    <View style={{ flex: 1, backgroundColor: COLORS.surface }}>
      {/* Tabs */}
      <View
        style={{
          flexDirection: 'row',
          backgroundColor: COLORS.white,
          borderBottomWidth: 1,
          borderBottomColor: COLORS.border,
        }}
      >
        <TouchableOpacity
          style={{
            flex: 1,
            paddingVertical: SPACING.md,
            alignItems: 'center',
            borderBottomWidth: activeTab === 'upcoming' ? 2 : 0,
            borderBottomColor: COLORS.primary,
          }}
          onPress={() => setActiveTab('upcoming')}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: activeTab === 'upcoming' ? 'bold' : 'normal',
              color: activeTab === 'upcoming' ? COLORS.primary : COLORS.textSecondary,
            }}
          >
            Upcoming
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            flex: 1,
            paddingVertical: SPACING.md,
            alignItems: 'center',
            borderBottomWidth: activeTab === 'past' ? 2 : 0,
            borderBottomColor: COLORS.primary,
          }}
          onPress={() => setActiveTab('past')}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: activeTab === 'past' ? 'bold' : 'normal',
              color: activeTab === 'past' ? COLORS.primary : COLORS.textSecondary,
            }}
          >
            Past
          </Text>
        </TouchableOpacity>
      </View>

      {/* Bookings List */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: SPACING.lg }}
        refreshControl={<RefreshControl refreshing={refreshing}  />}
      >
        {bookings.length === 0 ? (
          <View style={{ padding: SPACING.xxl, alignItems: 'center' }}>
            <Ionicons name="calendar-outline" size={64} color={COLORS.gray300} />
            <Text style={{ marginTop: SPACING.md, color: COLORS.textSecondary, fontSize: 16 }}>
              No bookings found
            </Text>
          </View>
        ) : (
          bookings.map((booking) => (
            <TouchableOpacity
              key={booking._id}
              style={{
                backgroundColor: COLORS.white,
                borderRadius: BORDER_RADIUS.lg,
                padding: SPACING.md,
                marginBottom: SPACING.md,
                ...SHADOWS.md,
              }}
              onPress={() => router.push(`/`)}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.sm }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', color: COLORS.text, flex: 1 }}>
                  {booking.venue || 'Venue'}
                </Text>
                <View
                  style={{
                    paddingHorizontal: SPACING.sm,
                    paddingVertical: SPACING.xs,
                    borderRadius: BORDER_RADIUS.sm,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: '600',
                      textTransform: 'capitalize',
                    }}
                  >
                    {booking.status}
                  </Text>
                </View>
              </View>

              <View style={{ marginBottom: SPACING.xs }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.xs }}>
                  <Ionicons name="calendar-outline" size={16} color={COLORS.textSecondary} />
                  <Text style={{ marginLeft: SPACING.xs, color: COLORS.textSecondary }}>
                    {new Date(booking.date).toLocaleDateString()}
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Ionicons name="time-outline" size={16} color={COLORS.textSecondary} />
                  <Text style={{ marginLeft: SPACING.xs, color: COLORS.textSecondary }}>
                    {booking.startTime} - {booking.endTime}
                  </Text>
                </View>
              </View>

              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: SPACING.sm, paddingTop: SPACING.sm, borderTopWidth: 1, borderTopColor: COLORS.border }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', color: COLORS.primary }}>
                  ₹{booking.totalAmount}
                </Text>
                <Ionicons name="chevron-forward" size={20} color={COLORS.gray400} />
              </View>
            </TouchableOpacity>
          ))
        )} 
      </ScrollView>
    </View>
  );
}
