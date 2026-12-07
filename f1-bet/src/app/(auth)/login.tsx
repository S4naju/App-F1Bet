import { Link } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { ErrorBanner } from '@/components/Feedback';
import { TextField } from '@/components/TextField';
import { colors } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { DEMO_EMAIL, DEMO_PASSWORD } from '@/services/seed';
import { isValidEmail, warning } from '@/utils/helpers';

type Errors = { email?: string; password?: string };

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    const next: Errors = {};
    if (!email.trim()) next.email = 'Informe seu e-mail.';
    else if (!isValidEmail(email)) next.email = 'E-mail inválido.';
    if (!password) next.password = 'Informe sua senha.';

    setErrors(next);
    setFormError(null);
    if (Object.keys(next).length > 0) {
      warning();
      return;
    }

    try {
      setLoading(true);
      await signIn(email, password);
    } catch (e) {
      warning();
      setFormError(e instanceof Error ? e.message : 'Erro inesperado ao entrar.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.root}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.stripe} />
          <Text style={styles.brand}>PALPITES F1</Text>
          <Text style={styles.subtitle}>
            Dê seus palpites antes de cada GP e dispute com os amigos, sem planilha no WhatsApp.
          </Text>

          {formError ? <ErrorBanner message={formError} /> : null}

          <TextField
            label="E-mail"
            value={email}
            onChangeText={setEmail}
            error={errors.email}
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="email"
            placeholder="voce@email.com"
          />
          <TextField
            label="Senha"
            value={password}
            onChangeText={setPassword}
            error={errors.password}
            secureTextEntry
            autoCapitalize="none"
            placeholder="Sua senha"
            onSubmitEditing={handleLogin}
          />

          <Button title="Entrar" onPress={handleLogin} loading={loading} />

          <Link href="/register" style={styles.link}>
            Ainda não tem conta? <Text style={{ color: colors.red }}>Cadastre-se</Text>
          </Link>

          <View style={styles.demo}>
            <Text style={styles.demoTitle}>Conta de teste</Text>
            <Text style={styles.demoText}>{DEMO_EMAIL}</Text>
            <Text style={styles.demoText}>senha: {DEMO_PASSWORD}</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 24, flexGrow: 1, justifyContent: 'center' },
  stripe: { height: 6, width: 64, backgroundColor: colors.red, borderRadius: 3, marginBottom: 16 },
  brand: { color: colors.text, fontSize: 34, fontWeight: '900', letterSpacing: 1 },
  subtitle: { color: colors.muted, fontSize: 14, marginTop: 6, marginBottom: 28, lineHeight: 20 },
  link: { color: colors.muted, textAlign: 'center', marginTop: 18, fontSize: 14 },
  demo: {
    marginTop: 28,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  demoTitle: { color: colors.muted, fontSize: 12, fontWeight: '700', marginBottom: 4 },
  demoText: { color: colors.text, fontSize: 14 },
});
