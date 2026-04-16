import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { AuthProvider } from '@/src/context/AuthContext';
import { ThemeProvider } from '@/src/context/ThemeContext';
import { SocketProvider } from '@/src/context/SocketContext';
import "react-native-reanimated";
import '@/global.css';

// Prevent splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  useEffect(() => {
    // Hide splash screen when app is ready
    const prepare = async () => {
      try {
        // Load fonts, initialize services, etc.
        await new Promise((resolve) => setTimeout(resolve, 1000));
      } catch (e) {
        console.warn(e);
      } finally {
        await SplashScreen.hideAsync();
      }
    };

    prepare();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <AuthProvider>
            <SocketProvider>
              <Stack
                screenOptions={{
                  headerShown: false,
                  contentStyle: { backgroundColor: '#EFEEEA' },
                }}
              >
                <Stack.Screen name="(auth)" options={{ headerShown: false }} />
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen name="(main)" options={{ headerShown: false }} />
                <Stack.Screen
                  name="venue/[id]"
                  options={{ presentation: 'card', headerShown: true }}
                />
                <Stack.Screen
                  name="booking/[id]"
                  options={{ presentation: 'card', headerShown: true }}
                />
                <Stack.Screen
                  name="group-match/[id]"
                  options={{ presentation: 'card', headerShown: true }}
                />
                <Stack.Screen
                  name="profile"
                  options={{ presentation: 'card', headerShown: true }}
                />
              </Stack>
              <StatusBar style='light' />
            </SocketProvider>
          </AuthProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
