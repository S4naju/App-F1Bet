import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { EmptyState, ErrorBanner } from '@/components/Feedback';
import { PredictionForm } from '@/components/PredictionForm';
import { Screen } from '@/components/Screen';
import { colors, radius } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { usePalpites } from '@/contexts/PalpitesContext';
import { getGp } from '@/data/f1';
import { success, warning } from '@/utils/helpers';
import {
  emptyValues,
  FormErrors,
  FormValues,
  fromFields,
  randomValues,
  toFields,
  validatePrediction,
} from '@/utils/predictionForm';
import { GpHeader } from '@/components/GpHeader';

/** Apuração do GP: lançar o resultado oficial recalcula o ranking de todos. */
export default function ResultScreen() {
  const { round } = useLocalSearchParams<{ round: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const { palpites, results, saveResult, removeResult } = usePalpites();

  const gp = getGp(Number(round));
  const existing = gp ? results[gp.round] : undefined;
  const myPalpite = palpites.find((p) => p.userId === user?.id && p.round === gp?.round);

  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (existing) setValues(fromFields(existing));
  }, [existing?.updatedAt]);

  if (!gp) {
    return (
      <Screen edges={['bottom']}>
        <EmptyState icon="help-outline" title="GP não encontrado" text="Volte ao calendário e escolha outro GP." />
      </Screen>
    );
  }

  // Modo apresentação: preenche o resultado para mostrar a apuração ao vivo.
  function fillRandom() {
    if (!gp) return;
    setErrors({});
    setValues(randomValues(gp.sprint));
  }

  function fillFromMyPalpite() {
    if (myPalpite) {
      setErrors({});
      setValues(fromFields(myPalpite));
    }
  }

  async function handleSave() {
    if (!gp) return;
    const found = validatePrediction(values, gp.sprint);
    setErrors(found);
    setSubmitError(null);
    if (Object.keys(found).length > 0) {
      warning();
      return;
    }
    try {
      setSaving(true);
      await saveResult(gp.round, toFields(values, gp.sprint));
      success();
      router.back();
    } catch (e) {
      warning();
      setSubmitError(e instanceof Error ? e.message : 'Não foi possível salvar o resultado.');
    } finally {
      setSaving(false);
    }
  }

  function handleDelete() {
    if (!gp) return;
    const gpRound = gp.round;
    Alert.alert('Remover resultado', 'Os pontos deste GP serão removidos do ranking.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Remover',
        style: 'destructive',
        onPress: async () => {
          try {
            setDeleting(true);
            await removeResult(gpRound);
            success();
            router.back();
          } catch (e) {
            warning();
            setSubmitError(e instanceof Error ? e.message : 'Não foi possível remover.');
          } finally {
            setDeleting(false);
          }
        },
      },
    ]);
  }

  return (
    <Screen edges={['bottom']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <GpHeader gp={gp} />
          <Text style={styles.sub}>
            Informe o resultado oficial para apurar os palpites e atualizar o ranking dos amigos.
          </Text>

          {submitError ? <ErrorBanner message={submitError} /> : null}

          <View style={styles.demo}>
            <Text style={styles.demoTitle}>Modo apresentação</Text>
            <Text style={styles.demoText}>
              Preencha o resultado automaticamente para mostrar a apuração e o ranking ao vivo.
            </Text>
            <View style={{ gap: 8, marginTop: 10 }}>
              <Button title="Resultado aleatório" icon="casino" variant="ghost" onPress={fillRandom} />
              {myPalpite ? (
                <Button title="Copiar meu palpite (acerto total)" icon="track-changes" variant="ghost" onPress={fillFromMyPalpite} />
              ) : null}
            </View>
          </View>

          <PredictionForm
            values={values}
            errors={errors}
            sprint={gp.sprint}
            onChange={(patch) => setValues((v) => ({ ...v, ...patch }))}
          />

          <Button title="Salvar resultado" icon="save" onPress={handleSave} loading={saving} />
          {existing ? (
            <>
              <Text />
              <Button title="Remover resultado" icon="delete" variant="danger" onPress={handleDelete} loading={deleting} />
            </>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 40 },
  title: { color: colors.text, fontSize: 24, fontWeight: '900' },
  sub: { color: colors.muted, fontSize: 13, marginTop: 4, marginBottom: 16, lineHeight: 18 },
  demo: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border,
    borderRadius: radius,
    padding: 14,
    marginBottom: 16,
  },
  demoTitle: { color: colors.text, fontWeight: '800', fontSize: 14 },
  demoText: { color: colors.muted, fontSize: 12, marginTop: 2, lineHeight: 17 },
});
