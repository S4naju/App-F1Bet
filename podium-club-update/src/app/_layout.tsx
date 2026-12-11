import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { AuthProvider } from '@/contexts/AuthContext';
import { PalpitesProvider } from '@/contexts/PalpitesContext';
import { configureNotifications } from '@/services/notifications';

configureNotifications();

export default function RootLayout() {
  return (
    <AuthProvider>
      <PalpitesProvider>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false }} />
      </PalpitesProvider>
    </AuthProvider>
  );
}
