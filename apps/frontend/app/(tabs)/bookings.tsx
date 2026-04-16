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
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BookingStatus } from '@/src/config/constants';

export default function BookingsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

  return (
    <View className="flex-1 bg-background" style={{ paddingTop: insets.top + 16 }}>
      {/* Header */}
      <View className="px-6 mb-4">
        <Text className="text-3xl font-black text-foreground">My Bookings</Text>
      </View>
      {/* Tabs */}
      <View className="px-6 mb-6">
        <View className="flex-row bg-card-bg p-1 rounded-2xl border border-card-border shadow-sm">
          <TouchableOpacity
            className={`flex-1 py-3 rounded-xl items-center ${activeTab === 'upcoming' ? 'bg-accent shadow-md shadow-accent/20' : ''}`}
            onPress={() => setActiveTab('upcoming')}
          >
            <Text className={`font-black text-sm tracking-wide uppercase ${activeTab === 'upcoming' ? 'text-white' : 'text-muted-foreground'}`}>
              Upcoming
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 py-3 rounded-xl items-center ${activeTab === 'past' ? 'bg-accent shadow-md shadow-accent/20' : ''}`}
            onPress={() => setActiveTab('past')}
          >
            <Text className={`font-black text-sm tracking-wide uppercase ${activeTab === 'past' ? 'text-white' : 'text-muted-foreground'}`}>
              Past
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Bookings List */}
      <ScrollView
        className="flex-1 px-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        refreshControl={<RefreshControl refreshing={refreshing} tintColor="#15803d" />}
      >
        {bookings.length === 0 ? (
          <View className="items-center justify-center pt-24">
            <View className="w-32 h-32 bg-accent/5 rounded-full items-center justify-center mb-6 border-2 border-dashed border-accent/20">
              <Ionicons name="calendar-outline" size={64} color="#15803d" />
            </View>
            <Text className="text-2xl font-black text-foreground text-center mb-2">No Bookings Yet</Text>
            <Text className="text-muted-foreground text-center mx-10 leading-6">
              You don't have any {activeTab} bookings. When you book an arena, it will appear here.
            </Text>
          </View>
        ) : (
          bookings.map((booking) => (
             <TouchableOpacity
              key={booking._id}
              className="bg-card-bg mb-4 rounded-[24px] shadow-sm border border-card-border p-5"
              onPress={() => router.push(`/booking/${String(booking._id)}` as any)}
            >
              <View className="flex-row justify-between items-start mb-4">
                <Text className="text-xl font-black text-foreground flex-1 pr-4">
                  {booking.venue || 'Sports Arena'}
                </Text>
                <View className={`px-3 py-1.5 rounded-xl ${booking.status === 'confirmed' ? 'bg-accent/10' : 'bg-orange-500/10'}`}>
                  <Text className={`text-xs font-black uppercase ${booking.status === 'confirmed' ? 'text-accent' : 'text-orange-500'}`}>
                    {booking.status || 'Pending'}
                  </Text>
                </View>
              </View>

              <View className="bg-background rounded-2xl p-4 mb-4 flex-row justify-between">
                <View className="flex-row items-center">
                  <View className="bg-accent/10 w-10 h-10 rounded-full items-center justify-center mr-3">
                     <Ionicons name="calendar" size={18} color="#15803d" />
                  </View>
                  <View>
                    <Text className="text-xs text-muted-foreground font-bold mb-1">Date</Text>
                    <Text className="text-sm font-black text-foreground">
                      {new Date(booking.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </Text>
                  </View>
                </View>
                
                <View className="w-px bg-card-border" />

                <View className="flex-row items-center">
                   <View className="bg-accent/10 w-10 h-10 rounded-full items-center justify-center mr-3">
                     <Ionicons name="time" size={18} color="#15803d" />
                  </View>
                  <View>
                    <Text className="text-xs text-muted-foreground font-bold mb-1">Time</Text>
                    <Text className="text-sm font-black text-foreground">
                      {booking.startTime}
                    </Text>
                  </View>
                </View>
              </View>

              <View className="flex-row justify-between items-center border-t border-card-border/50 pt-4 mt-2">
                <Text className="text-lg font-black text-foreground">
                  ₹{booking.totalAmount || '0'}
                </Text>
                <View className="flex-row items-center gap-1">
                   <Text className="text-sm font-bold text-accent px-1">View Details</Text>
                   <Ionicons name="arrow-forward" size={16} color="#15803d" />
                </View>
              </View>
            </TouchableOpacity>
          ))
        )} 
      </ScrollView>
    </View>
  );
}
