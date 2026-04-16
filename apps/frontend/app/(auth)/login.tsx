import React, { useState } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/src/context/AuthContext';
import { Button } from '@/src/components/common/Button';
import { Input } from '@/src/components/common/Input';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen() {
  const router = useRouter();
  const { login, isLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    try {
      await login(email, password);
      router.replace('/(tabs)');
    } catch (error: any) {
      console.error('Login error:', error);
      const errorMessage = error?.response?.data?.message || 'Invalid email or password. Please try again.';
      Alert.alert('Login Failed', errorMessage);
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        className="bg-background"
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 justify-center p-8">
          {/* Header Section */}
          <View className="mb-10 items-center">
            <View className="w-20 h-20 bg-accent rounded-3xl items-center justify-center mb-6 shadow-lg shadow-accent/20">
              <Ionicons name="football" size={40} color="white" />
            </View>
            <Text className="text-3xl font-bold text-foreground mb-2 text-center">
              Welcome Back
            </Text>
            <Text className="text-base text-muted-foreground text-center px-4">
              Sign in to continue booking your favorite turfs
            </Text>
          </View>

          {/* Form Section */}
          <View className="space-y-1">
            <Input
              label="Email Address"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
              }}
              placeholder="john.doe@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              leftIcon="mail-outline"
              error={errors.email}
            />

            <Input
              label="Password"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (errors.password) setErrors(prev => ({ ...prev, password: '' }));
              }}
              placeholder="••••••••"
              secureTextEntry
              leftIcon="lock-closed-outline"
              error={errors.password}
            />
          </View>

          <TouchableOpacity
            onPress={() => router.push('/(auth)/forgot-password')}
            className="self-end mb-8 py-2"
          >
            <Text className="text-accent font-bold text-sm">
              Forgot Password?
            </Text>
          </TouchableOpacity>

          {/* Submit Button */}
          <View className="space-y-4">
            <Button
              title="Sign In"
              onPress={handleLogin}
              loading={isLoading}
              size="large"
            />

            {__DEV__ && (
              <TouchableOpacity
                onPress={async () => {
                  try {
                    await login('rohan@test.com', 'Rohan@12345');
                    router.replace('/(tabs)');
                  } catch (error) {
                    Alert.alert('Dev Login Failed', 'Check backend or credentials');
                  }
                }}
                className="w-full py-4 border border-dashed border-accent/50 rounded-xl items-center bg-accent/5"
              >
                <Text className="text-accent font-bold">Login as Developer</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Footer Links */}
          <View className="flex-row justify-center mt-8 items-center">
            <Text className="text-muted-foreground text-sm">
              Don't have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
              <Text className="text-accent font-bold text-sm">Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
