import React from 'react';
import { View, Image, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { cn } from '@/src/lib/utils';

interface ArenaHeaderProps {
  imageUri?: string;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  className?: string;
}

export function ArenaHeader({ imageUri, isFavorite, onToggleFavorite, className }: ArenaHeaderProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View className={cn("relative w-full h-[50%] overflow-hidden", className)}>
      <Image
        source={imageUri ? { uri: imageUri } : require('@/assets/images/empty-stadium-field-football.jpg')}
        className="w-full h-full"
        resizeMode="cover"
      />
      
      {/* Overlay for better button visibility */}
      <View className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-black/40 to-transparent" />

      <View 
        style={{ paddingTop: Math.max(insets.top, 16) }} 
      >
        <View className="flex-row justify-between items-center px-6 mt-4">
          <TouchableOpacity 
            onPress={() => router.back()}
            className="bg-white/90 p-2.5 rounded-full shadow-lg items-center justify-center transform active:scale-95"
          >
            <Ionicons name="chevron-back" size={24} color="#000" />
          </TouchableOpacity>

          <View className="flex-row gap-3">
            <TouchableOpacity 
              className="bg-white/90 p-2.5 rounded-full shadow-lg items-center justify-center transform active:scale-95"
            >
              <Ionicons name="share-outline" size={22} color="#000" />
            </TouchableOpacity>
            
            <TouchableOpacity 
              onPress={onToggleFavorite}
              className="bg-white/90 p-2.5 rounded-full shadow-lg items-center justify-center transform active:scale-95"
            >
              <Ionicons 
                name={isFavorite ? "heart" : "heart-outline"} 
                size={22} 
                color={isFavorite ? "#ef4444" : "#000"} 
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      
      {/* Bottom curved mask style - simple representation with a view */}
      <View 
        className="absolute -bottom-px left-0 right-0 h-8 bg-background" 
        style={{ borderTopLeftRadius: 32, borderTopRightRadius: 32 }}
      />
    </View>
  );
}
