import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cn } from '@/src/lib/utils';

interface RatingsSummaryProps {
  rating: number;
  totalReviews: number;
  breakdown?: {
    stars: number;
    count: number;
    percentage: number;
  }[];
  className?: string;
}

export function RatingsSummary({ rating, totalReviews, breakdown, className }: RatingsSummaryProps) {
  // Mock breakdown if not provided
  const ratingsBreakdown = breakdown || [
    { stars: 5, count: 85, percentage: 70.8 },
    { stars: 4, count: 25, percentage: 20.8 },
    { stars: 3, count: 10, percentage: 8.4 },
  ];

  return (
    <View className={cn("p-6 bg-card-bg border border-card-border rounded-3xl", className)}>
      <Text className="text-xl font-bold mb-6">Ratings & Reviews</Text>
      
      <View className="flex-row items-center mb-6">
        <View className="items-center justify-center mr-8">
          <Text className="text-5xl font-black text-foreground mb-1">{rating.toFixed(1)}</Text>
          <View className="flex-row gap-0.5 mb-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Ionicons 
                key={s} 
                name={s <= Math.round(rating) ? "star" : "star-outline"} 
                size={14} 
                color={s <= Math.round(rating) ? "#fbbf24" : "#cbd5e1"} 
              />
            ))}
          </View>
          <Text className="text-[10px] text-muted-foreground">{totalReviews} verified reviews</Text>
        </View>
        
        <View className="flex-1 gap-2.5">
          {ratingsBreakdown.map((item) => (
            <View key={item.stars} className="flex-row items-center gap-3">
              <Text className="text-xs font-semibold w-2.5">{item.stars}</Text>
              <View className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                <View 
                  className="h-full bg-accent rounded-full" 
                  style={{ width: `${item.percentage}%` }} 
                />
              </View>
              <Text className="text-[10px] font-medium text-muted-foreground w-6 text-right">
                {Math.round(item.percentage)}%
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
