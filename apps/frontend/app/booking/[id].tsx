import React from 'react';
import { View, Text } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';

export default function BookingScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();

    return (
        <View className="flex-1 justify-center items-center bg-background">
            <Stack.Screen options={{ title: 'Book Venue', headerShown: true }} />
            <Text className="text-xl font-bold">Booking for Venue ID: {id}</Text>
            <Text className="text-muted-foreground mt-2">Booking flow implementation coming soon...</Text>
        </View>
    );
}
