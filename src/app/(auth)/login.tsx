import { Link } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandLogo } from '@/components/BrandLogo';
import { Button } from '@/components/Button';
import { CheckeredStripe } from '@/components/CheckeredStripe';
import { ErrorBanner } from '@/components/Feedback';
import { Icon } from '@/components/Icon';
import { TextField } from '@/components/TextField';
import { colors, radius, shadow } from '@/constants/theme';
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
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <BrandLogo tagline="BOLÃO DE FÓRMULA 1" />
          <Text style={styles.subtitle}>
            Dê seus palpites antes de cada GP e dispute com os amigos, sem planilha no WhatsApp.
          </Text>

          <View style={styles.card}>
            <CheckeredStripe cols={80} cell={6} opacity={0.12} />
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>Entrar</Text>

              {formError ? <ErrorBanner message={formError} /> : null}

              <TextField
                label="E-mail"
                icon="mail-outline"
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
                icon="lock-outline"
                value={password}
                onChangeText={setPassword}
                error={errors.password}
                secureTextEntry
                autoCapitalize="none"
                placeholder="Sua senha"
                onSubmitEditing={handleLogin}
              />

              <Button title="Entrar" icon="login" onPress={handleLogin} loading={loading} />
            </View>
          </View>

          <Link href="/register" style={styles.link}>
            Ainda não tem conta? <Text style={{ color: colors.red }}>Cadastre-se</Text>
          </Link>

          <View style={styles.demo}>
            <View style={styles.demoHeader}>
              <Icon name="key" size={16} color={colors.yellow} />
              <Text style={styles.demoTitle}>Conta de teste</Text>
            </View>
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
  subtitle: { color: colors.muted, fontSize: 14, marginTop: 16, marginBottom: 24, lineHeight: 20 },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius + 4,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    ...shadow,
  },
  cardBody: { padding: 18, paddingTop: 14 },
  cardTitle: { color: colors.text, fontSize: 20, fontWeight: '900', marginBottom: 14 },
  link: { color: colors.muted, textAlign: 'center', marginTop: 18, fontSize: 14 },
  demo: {
    marginTop: 28,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  demoHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  demoTitle: { color: colors.muted, fontSize: 12, fontWeight: '700' },
  demoText: { color: colors.text, fontSize: 14 },
});
