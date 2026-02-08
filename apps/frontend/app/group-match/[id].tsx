import React from 'react';
import { View, Text } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';

export default function GroupMatchScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();

    return (
        <View className="flex-1 justify-center items-center bg-background">
            <Stack.Screen options={{ title: 'Group Match', headerShown: true }} />
            <Text className="text-xl font-bold">Group Match ID: {id}</Text>
            <Text className="text-muted-foreground mt-2">Group match details coming soon...</Text>
        </View>
    );
}
