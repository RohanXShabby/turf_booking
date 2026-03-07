import React from 'react';
import { View, Text, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/button';
import { cn } from '@/src/lib/utils';

interface BookingBottomBarProps {
  price: string;
  onBookNow?: () => void;
  className?: string;
}

export function BookingBottomBar({ price, onBookNow, className }: BookingBottomBarProps) {
  return (
    <View className={cn("absolute bottom-0 inset-x-0 bg-background border-t border-card-border pb-10 pt-4 px-6 shadow-2xl z-50", className)}>
      <SafeAreaView edges={['bottom']}>
        <View className="flex-row items-center justify-between py-2">
          <View className="mr-6">
            <Text className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest mb-1">
              Hourly Rate
            </Text>
            <View className="flex-row items-baseline gap-1">
              <Text className="text-3xl font-black text-foreground">{price}</Text>
              <Text className="text-xs font-semibold text-muted-foreground">/ hr</Text>
            </View>
          </View>
          
          <Button 
            className="flex-1 rounded-2xl bg-accent shadow-lg shadow-accent/20 h-16"
            label="Book Now"
            labelClasses="text-lg font-black tracking-tight"
            onPress={onBookNow}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}
