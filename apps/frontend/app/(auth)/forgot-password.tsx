import React, { useState } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/src/components/common/Button';
import { Input } from '@/src/components/common/Input';
import { Ionicons } from '@expo/vector-icons';

export default function ForgotPasswordScreen() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | undefined>();
    const [isSent, setIsSent] = useState(false);

    const handleResetPassword = async () => {
        if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError('Please enter a valid email address');
            return;
        }

        setIsLoading(true);
        setError(undefined);

        try {
            // Mock API call - you'll need to implement this in authService later
            await new Promise(resolve => setTimeout(resolve, 2000));
            setIsSent(true);
        } catch (err) {
            console.error('Password reset error:', err);
            setError('Failed to send reset link. Please try again.');
        } finally {
            setIsLoading(false);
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
                            <Ionicons name="key-outline" size={40} color="white" />
                        </View>
                        <Text className="text-3xl font-bold text-foreground mb-2 text-center">
                            Forgot Password?
                        </Text>
                        <Text className="text-base text-muted-foreground text-center px-4">
                            No worries! Enter your email and we'll send you a link to reset your password.
                        </Text>
                    </View>

                    {isSent ? (
                        <View className="bg-card-bg p-8 rounded-2xl border border-card-border items-center shadow-sm">
                            <View className="w-16 h-16 bg-success/20 rounded-full items-center justify-center mb-6">
                                <Ionicons name="checkmark-done" size={32} color="var(--color-success)" />
                            </View>
                            <Text className="text-xl font-bold text-foreground mb-3 text-center">
                                Reset Link Sent!
                            </Text>
                            <Text className="text-muted-foreground text-center mb-8 leading-5">
                                We've sent an email to <Text className="font-bold text-foreground">{email}</Text> with instructions to reset your password.
                            </Text>
                            <Button
                                title="Back to Login"
                                onPress={() => router.replace('/(auth)/login')}
                                size="large"
                                style="w-full"
                            />
                            <TouchableOpacity
                                onPress={() => setIsSent(false)}
                                className="mt-6"
                            >
                                <Text className="text-accent font-bold text-sm">Resend Link</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <View>
                            <View className="mb-8">
                                <Input
                                    label="Email Address"
                                    value={email}
                                    onChangeText={(text) => {
                                        setEmail(text);
                                        if (error) setError(undefined);
                                    }}
                                    placeholder="john.doe@example.com"
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    leftIcon="mail-outline"
                                    error={error}
                                />
                            </View>

                            <Button
                                title="Send Reset Link"
                                onPress={handleResetPassword}
                                loading={isLoading}
                                size="large"
                            />

                            <TouchableOpacity
                                onPress={() => router.back()}
                                className="mt-8 self-center flex-row items-center"
                            >
                                <Ionicons name="arrow-back" size={16} color="var(--color-accent)" className="mr-1" />
                                <Text className="text-accent font-bold text-sm">
                                    Back to Login
                                </Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
