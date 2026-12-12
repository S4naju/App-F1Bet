import { Redirect, Stack } from 'expo-router';

import { Loading } from '@/components/Feedback';
import { colors } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';

// Proteção de rotas: sem sessão, nenhuma tela interna é acessível.
export default function AppLayout() {
  const { user, loading } = useAuth();
  if (loading) return <Loading brand message="Ligando os motores..." />;
  if (!user) return <Redirect href="/login" />;

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.bg },
        headerTintColor: colors.text,
        headerTitleStyle: { fontWeight: '800' },
        headerShadowVisible: false,
        headerBackButtonDisplayMode: 'minimal',
        contentStyle: { backgroundColor: colors.bg },
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="gp/[round]" options={{ title: 'Palpite' }} />
      <Stack.Screen name="resultado/[round]" options={{ title: 'Resultado oficial' }} />
    </Stack>
  );
}
