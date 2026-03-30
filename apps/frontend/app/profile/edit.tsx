import React from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/src/context/AuthContext';

export default function EditProfileScreen() {
  const router = useRouter();
  const { user } = useAuth();

  return (
    <ScrollView className="flex-1 bg-background">
      {/* Header */}
      <View className="flex-row items-center px-6 pt-14 pb-6 bg-card-bg border-b border-card-border">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="arrow-back" size={24} className="text-foreground" />
        </TouchableOpacity>
        <Text className="text-2xl font-bold text-foreground">Edit Profile</Text>
      </View>

      {/* Avatar Section */}
      <View className="items-center py-8 bg-card-bg border-b border-card-border mb-6">
        <View className="relative w-24 h-24 rounded-full bg-accent/10 items-center justify-center">
          <Ionicons name="person" size={50} className="text-accent" />
          <TouchableOpacity className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-accent border-2 border-card-bg items-center justify-center">
            <Ionicons name="camera" size={16} className="text-background" />
          </TouchableOpacity>
        </View>
        <Text className="text-accent font-semibold text-sm mt-3">Change Avatar</Text>
      </View>

      {/* Form */}
      <View className="px-6 space-y-6">
        <View>
          <Text className="text-muted-foreground text-sm font-medium mb-2">Full Name</Text>
          <TextInput
            placeholder="John Doe"
            defaultValue={user?.name}
            className="w-full bg-card-bg border border-card-border rounded-xl px-4 py-3 text-foreground text-base focus:border-accent"
          />
        </View>

        <View>
          <Text className="text-muted-foreground text-sm font-medium mb-2">Email Address</Text>
          <TextInput
            placeholder="john@example.com"
            defaultValue={user?.email}
            editable={false}
            className="w-full bg-card-bg/50 border border-card-border rounded-xl px-4 py-3 text-muted-foreground text-base"
          />
        </View>

        <View className="mb-6">
          <Text className="text-muted-foreground text-sm font-medium mb-2">Phone Number</Text>
          <TextInput
            placeholder="+91 99999 99999"
            defaultValue={user?.phone}
            keyboardType="phone-pad"
            className="w-full bg-card-bg border border-card-border rounded-xl px-4 py-3 text-foreground text-base focus:border-accent"
          />
        </View>

        <TouchableOpacity 
          onPress={() => router.back()}
          className="bg-accent rounded-2xl py-4 items-center shadow-lg shadow-accent/20"
        >
          <Text className="text-background font-bold text-lg">Save Changes</Text>
        </TouchableOpacity>
      </View>
      <View className="h-10" />
    </ScrollView>
  );
}
