import { Link } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandLogo } from '@/components/BrandLogo';
import { Button } from '@/components/Button';
import { ErrorBanner } from '@/components/Feedback';
import { TeamPicker } from '@/components/TeamPicker';
import { TextField } from '@/components/TextField';
import { colors } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { isValidEmail, warning } from '@/utils/helpers';

type Errors = { name?: string; email?: string; password?: string; confirm?: string };

export default function RegisterScreen() {
  const { signUp } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [teamId, setTeamId] = useState('ferrari');
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = 'Informe seu nome.';
    if (!email.trim()) next.email = 'Informe seu e-mail.';
    else if (!isValidEmail(email)) next.email = 'E-mail inválido.';
    if (password.length < 6) next.password = 'A senha deve ter ao menos 6 caracteres.';
    if (confirm !== password) next.confirm = 'As senhas não conferem.';

    setErrors(next);
    setFormError(null);
    if (Object.keys(next).length > 0) {
      warning();
      return;
    }

    try {
      setLoading(true);
      await signUp(name, email, password, teamId);
    } catch (e) {
      warning();
      setFormError(e instanceof Error ? e.message : 'Erro inesperado ao cadastrar.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.root}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <BrandLogo size={52} />
          <Text style={styles.title}>Criar conta</Text>
          <Text style={styles.subtitle}>Entre no bolão e comece a palpitar.</Text>

          {formError ? <ErrorBanner message={formError} /> : null}

          <TextField
            label="Nome"
            icon="person-outline"
            autoComplete="name"
            value={name}
            onChangeText={setName}
            error={errors.name}
            placeholder="Seu nome"
          />
          <TextField
            label="E-mail"
            icon="mail-outline"
            autoComplete="email"
            value={email}
            onChangeText={setEmail}
            error={errors.email}
            autoCapitalize="none"
            keyboardType="email-address"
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
            placeholder="Mínimo de 6 caracteres"
          />
          <TextField
            label="Confirmar senha"
            icon="lock-reset"
            value={confirm}
            onChangeText={setConfirm}
            error={errors.confirm}
            secureTextEntry
            autoCapitalize="none"
            placeholder="Repita a senha"
            onSubmitEditing={handleRegister}
          />

          <TeamPicker value={teamId} onChange={setTeamId} label="Escolha sua escuderia" />

          <Button title="Cadastrar" icon="how-to-reg" onPress={handleRegister} loading={loading} />

          <Link href="/login" style={styles.link}>
            Já tem conta? <Text style={{ color: colors.red }}>Entrar</Text>
          </Link>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 24, flexGrow: 1, justifyContent: 'center' },
  title: { color: colors.text, fontSize: 28, fontWeight: '900', marginTop: 20 },
  subtitle: { color: colors.muted, fontSize: 14, marginTop: 6, marginBottom: 24 },
  link: { color: colors.muted, textAlign: 'center', marginTop: 18, fontSize: 14 },
});
