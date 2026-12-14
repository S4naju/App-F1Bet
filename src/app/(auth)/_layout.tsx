import { Redirect, Stack } from 'expo-router';

import { Loading } from '@/components/Feedback';
import { useAuth } from '@/contexts/AuthContext';

// qm já está logado n precisa ver login/cadastro
export default function AuthLayout() {
  const { user, loading } = useAuth();
  if (loading) return <Loading />;
  if (user) return <Redirect href="/" />;
  return <Stack screenOptions={{ headerShown: false }} />;
}
