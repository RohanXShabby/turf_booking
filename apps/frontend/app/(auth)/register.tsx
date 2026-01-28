import React, { useState } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/src/context/AuthContext';
import { Button } from '@/src/components/common/Button';
import { Input } from '@/src/components/common/Input';

export default function RegisterScreen() {
    const router = useRouter();
    const { register, isLoading } = useAuth();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string; confirmPassword?: string }>({});

    const validate = () => {
        const newErrors: { name?: string; email?: string; password?: string; confirmPassword?: string } = {};

        if (!name.trim()) newErrors.name = 'Name is required';

        if (!email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Email is invalid';
        }

        if (!password) {
            newErrors.password = 'Password is required';
        } else if (password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        if (password !== confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleRegister = async () => {
        if (!validate()) return;

        try {
            // Assuming register function exists in useAuth
            // await register(name, email, password);
            console.log('Registering...', { name, email, password });
            router.replace('/(tabs)');
        } catch (error: any) {
            console.error('Registration error:', error);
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
                            Create Account
                        </Text>
                        <Text className="text-lg text-muted-foreground">
                            Join us to book your favorite turfs
                        </Text>
                    </View>

                    <View className="space-y-4">
                        <Input
                            label="Full Name"
                            value={name}
                            onChangeText={setName}
                            placeholder="Enter your name"
                            error={errors.name}
                        />

                        <Input
                            label="Email"
                            value={email}
                            onChangeText={setEmail}
                            placeholder="Enter your email"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            error={errors.email}
                        />

                        <Input
                            label="Password"
                            value={password}
                            onChangeText={setPassword}
                            placeholder="Create a password"
                            secureTextEntry
                            error={errors.password}
                        />

                        <Input
                            label="Confirm Password"
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                            placeholder="Confirm your password"
                            secureTextEntry
                            error={errors.confirmPassword}
                        />
                    </View>

                    <View className="mt-8">
                        <Button
                            title={isLoading ? 'Creating Account...' : 'Sign Up'}
                            onPress={handleRegister}
                            disabled={isLoading}
                        />
                    </View>

                    <View className="flex-row justify-center mt-8">
                        <Text className="text-muted-foreground">Already have an account? </Text>
                        <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
                            <Text className="text-accent font-semibold">Sign In</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
