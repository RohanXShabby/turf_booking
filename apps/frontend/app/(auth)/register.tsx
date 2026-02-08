import React, { useState } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/src/context/AuthContext';
import { Button } from '@/src/components/common/Button';
import { Input } from '@/src/components/common/Input';
import { Ionicons } from '@expo/vector-icons';

export default function RegisterScreen() {
    const router = useRouter();
    const { register, isLoading } = useAuth();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleChange = (name: string, value: string) => {
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const validate = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) newErrors.name = 'Full name is required';

        if (!formData.email.trim()) {
            newErrors.email = 'Email address is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleRegister = async () => {
        if (!validate()) return;

        try {
            await register(formData.name, formData.email, formData.password);
            Alert.alert(
                'Registration Successful',
                'Account created! Please verify your email before logging in.',
                [{ text: 'OK', onPress: () => router.replace('/(auth)/login') }]
            );
        } catch (error: any) {
            console.error('Registration error:', error);
            const errorMessage = error?.response?.data?.message || 'Something went wrong. Please try again.';
            Alert.alert('Registration Failed', errorMessage);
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
                            Create Account
                        </Text>
                        <Text className="text-base text-muted-foreground text-center px-4">
                            Start booking the best turfs in your city today!
                        </Text>
                    </View>

                    {/* Form Section */}
                    <View className="space-y-1">
                        <Input
                            label="Full Name"
                            value={formData.name}
                            onChangeText={(text) => handleChange('name', text)}
                            placeholder="John Doe"
                            leftIcon="person-outline"
                            error={errors.name}
                        />

                        <Input
                            label="Email Address"
                            value={formData.email}
                            onChangeText={(text) => handleChange('email', text)}
                            placeholder="john.doe@example.com"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            leftIcon="mail-outline"
                            error={errors.email}
                        />

                        <Input
                            label="Password"
                            value={formData.password}
                            onChangeText={(text) => handleChange('password', text)}
                            placeholder="••••••••"
                            secureTextEntry
                            leftIcon="lock-closed-outline"
                            error={errors.password}
                        />

                        <Input
                            label="Confirm Password"
                            value={formData.confirmPassword}
                            onChangeText={(text) => handleChange('confirmPassword', text)}
                            placeholder="••••••••"
                            secureTextEntry
                            leftIcon="lock-closed-outline"
                            error={errors.confirmPassword}
                        />
                    </View>

                    {/* Submit Button */}
                    <View className="mt-6">
                        <Button
                            title="Sign Up"
                            onPress={handleRegister}
                            loading={isLoading}
                            size="large"
                        />
                    </View>

                    {/* Footer Links */}
                    <View className="flex-row justify-center mt-8 items-center">
                        <Text className="text-muted-foreground text-sm">
                            Already have an account?{' '}
                        </Text>
                        <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
                            <Text className="text-accent font-bold text-sm">Sign In</Text>
                        </TouchableOpacity>
                    </View>

                    <View className="mt-10 px-6">
                        <Text className="text-xs text-muted-foreground text-center leading-4">
                            By signing up, you agree to our{' '}
                            <Text className="text-accent underline">Terms of Service</Text> and{' '}
                            <Text className="text-accent underline">Privacy Policy</Text>
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
