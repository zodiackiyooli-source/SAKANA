import React, { useEffect } from 'react';
import { Stack, useRouter } from 'expo-router';
import * as Notifications from 'expo-notifications';
import { AppProvider, useApp } from '../context/AppContext';
import { StatusBar } from 'expo-status-bar';
import { scheduleFixedDailyReminders } from '../services/NotificationService';

function AppNavigator() {
  const router = useRouter();
  const { language } = useApp();

  useEffect(() => {
    scheduleFixedDailyReminders(language);
  }, [language]);

  useEffect(() => {
    // Handle cold-start notification tap
    Notifications.getLastNotificationResponseAsync().then((response) => {
      const route = response?.notification?.request?.content?.data?.route;
      if (typeof route === 'string') {
        setTimeout(() => router.push(route as any), 250);
      }
    });

    // Handle foreground/background notification tap
    const sub = Notifications.addNotificationResponseReceivedListener((response) => {
      const route = response?.notification?.request?.content?.data?.route;
      if (typeof route === 'string') {
        router.push(route as any);
      }
    });

    return () => sub.remove();
  }, []);

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#041812' },
          animation: 'fade',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="home" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="tasbih" />
        <Stack.Screen name="library" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="routine" />
        <Stack.Screen name="morning-adhkar" />
        <Stack.Screen name="evening-adhkar" />
        <Stack.Screen name="sleep-adhkar" />
        <Stack.Screen name="ducoyin" />
        <Stack.Screen name="dhikr-select" />
        <Stack.Screen name="custom-dhikr" />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <AppProvider>
      <AppNavigator />
    </AppProvider>
  );
}
