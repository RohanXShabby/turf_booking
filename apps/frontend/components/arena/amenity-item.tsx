import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cn } from '@/src/lib/utils';

interface AmenityItemProps {
  name: string;
  icon: keyof typeof Ionicons.glyphMap;
  className?: string;
}

export function AmenityItem({ name, icon, className }: AmenityItemProps) {
  return (
    <View className={cn("items-center justify-center p-4 bg-card-bg border border-card-border rounded-2xl w-[22%]", className)}>
      <View className="bg-accent/10 p-2 rounded-full mb-2">
        <Ionicons name={icon} size={20} color="#15803d" />
      </View>
      <Text className="text-[10px] font-medium text-muted-foreground text-center" numberOfLines={1}>
        {name}
      </Text>
    </View>
  );
}
