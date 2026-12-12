import { Redirect, Stack } from 'expo-router';

import { Loading } from '@/components/Feedback';
import { useAuth } from '@/contexts/AuthContext';

// Quem já está logado não precisa ver login/cadastro.
export default function AuthLayout() {
  const { user, loading } = useAuth();
  if (loading) return <Loading brand message="Ligando os motores..." />;
  if (user) return <Redirect href="/" />;
  return <Stack screenOptions={{ headerShown: false }} />;
}
