import React, { useState } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/src/components/common/Button';
import { Input } from '@/src/components/common/Input';

export default function ForgotPasswordScreen() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | undefined>();
    const [isSent, setIsSent] = useState(false);

    const handleResetPassword = async () => {
        if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
            setError('Please enter a valid email address');
            return;
        }

        setIsLoading(true);
        setError(undefined);

        try {
            // Mock API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            setIsSent(true);
        } catch (err) {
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
            >
                <View className="flex-1 justify-center p-6">
                    <View className="mb-8">
                        <Text className="text-4xl font-bold text-foreground mb-2">
                            Forgot Password
                        </Text>
                        <Text className="text-lg text-muted-foreground">
                            Enter your email to receive a reset link
                        </Text>
                    </View>

                    {isSent ? (
                        <View className="bg-success/10 p-6 rounded-xl items-center">
                            <Text className="text-lg font-semibold text-success mb-2 text-center">
                                Reset Link Sent!
                            </Text>
                            <Text className="text-muted-foreground text-center mb-6">
                                We've sent an email to {email} with instructions to reset your password.
                            </Text>
                            <Button
                                title="Back to Login"
                                onPress={() => router.push('/(auth)/login')}
                            />
                        </View>
                    ) : (
                        <View>
                            <View className="mb-6">
                                <Input
                                    label="Email"
                                    value={email}
                                    onChangeText={setEmail}
                                    placeholder="Enter your email"
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    error={error}
                                />
                            </View>

                            <Button
                                title={isLoading ? 'Sending...' : 'Send Reset Link'}
                                onPress={handleResetPassword}
                                disabled={isLoading}
                            />

                            <TouchableOpacity
                                onPress={() => router.back()}
                                className="mt-6 self-center"
                            >
                                <Text className="text-accent font-semibold">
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
