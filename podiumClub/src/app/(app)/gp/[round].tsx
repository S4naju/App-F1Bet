import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { ConfidencePicker } from '@/components/ConfidencePicker';
import { EmptyState, ErrorBanner } from '@/components/Feedback';
import { PredictionForm } from '@/components/PredictionForm';
import { ScoreBreakdown } from '@/components/ScoreBreakdown';
import { Screen } from '@/components/Screen';
import { colors, radius } from '@/constants/theme';
import { confirmAction } from '@/utils/confirm';
import { useAuth } from '@/contexts/AuthContext';
import { useClock } from '@/contexts/ClockContext';
import { usePalpites } from '@/contexts/PalpitesContext';
import { formatRange, getGp, isLocked } from '@/data/f1';
import { useGoldenChips } from '@/hooks/useGoldenChips';
import { useRemoveResult } from '@/hooks/useRemoveResult';
import { scorePalpite } from '@/services/scoring';
import { Confidence } from '@/types';
import { success, warning } from '@/utils/helpers';
import {
  emptyValues,
  FormErrors,
  FormValues,
  fromFields,
  toFields,
  validatePrediction,
} from '@/utils/predictionForm';
import { GpHeader } from '@/components/GpHeader';
import { OthersPalpites } from '@/components/OthersPalpites';
import { Icon } from '@/components/Icon';

export default function GpScreen() {
  const { round } = useLocalSearchParams<{ round: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const { palpites, results, savePalpite, removePalpite } = usePalpites();
  const { now } = useClock();

  const gp = getGp(Number(round));
  const existing = palpites.find((p) => p.userId === user?.id && p.round === gp?.round);
  const result = gp ? results[gp.round] : undefined;
  const locked = gp ? isLocked(gp, now()) || !!result : true;
  const { left: goldenLeft } = useGoldenChips(existing?.id);
  const { confirmRemove, removing } = useRemoveResult(gp);

  const [values, setValues] = useState<FormValues>(emptyValues);
  const [confidence, setConfidence] = useState<Confidence>(2);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Preenche o formulário quando já existe palpite (modo edição).
  useEffect(() => {
    if (existing) {
      setValues(fromFields(existing));
      setConfidence(existing.confidence);
    }
  }, [existing?.updatedAt]);


  if (!gp) {
    return (
      <Screen edges={['bottom']}>
        <EmptyState icon="help-outline" title="GP não encontrado" text="Volte ao calendário e escolha outro GP." />
      </Screen>
    );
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
      await savePalpite({
        id: existing?.id,
        round: gp.round,
        confidence,
        ...toFields(values, gp.sprint),
      });
      success();
      router.back();
    } catch (e) {
      warning();
      setSubmitError(e instanceof Error ? e.message : 'Não foi possível salvar o palpite.');
    } finally {
      setSaving(false);
    }
  }

  function handleDelete() {
    if (!existing) return;
    confirmAction('Excluir palpite', 'Tem certeza que deseja excluir este palpite?', 'Excluir', async () => {
      try {
        setDeleting(true);
        await removePalpite(existing.id);
        success();
        router.back();
      } catch (e) {
        warning();
        setSubmitError(e instanceof Error ? e.message : 'Não foi possível excluir.');
      } finally {
        setDeleting(false);
      }
    });
  }

  const score = existing && result ? scorePalpite(existing, result) : undefined;

  return (
    <Screen edges={['bottom']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <GpHeader gp={gp} />

          {result ? (
            <View style={styles.lockedInfo}>
              <Icon name="flag" size={18} color={colors.green} />
              <Text style={styles.lockedText}>Resultado oficial lançado. Palpites encerrados.</Text>
            </View>
          ) : locked ? (
            <View style={styles.lockedInfo}>
              <Icon name="lock" size={18} color={colors.yellow} />
              <Text style={styles.lockedText}>Palpites encerrados: o fim de semana já começou.</Text>
            </View>
          ) : null}

          {score ? <ScoreBreakdown score={score} /> : null}
          {result && !existing ? (
            <Text style={styles.note}>Você não fez palpite para este GP.</Text>
          ) : null}

          {submitError ? <ErrorBanner message={submitError} /> : null}

          {existing || !locked ? (
            <>
              <PredictionForm
                values={values}
                errors={errors}
                sprint={gp.sprint}
                disabled={locked}
                onChange={(patch) => setValues((v) => ({ ...v, ...patch }))}
              />
              <ConfidencePicker
                value={confidence}
                onChange={setConfidence}
                disabled={locked}
                goldenLeft={goldenLeft}
              />
            </>
          ) : null}

          {!locked ? (
            <View style={styles.actions}>
              <Button
                title={existing ? 'Atualizar palpite' : 'Salvar palpite'}
                icon="save"
                onPress={handleSave}
                loading={saving}
              />
              {existing ? (
                <Button title="Excluir palpite" icon="delete" variant="danger" onPress={handleDelete} loading={deleting} />
              ) : null}

            </View>
          ) : null}

          <View style={[styles.actions, { marginTop: 20 }]}>
            <Button
              title={result ? 'Editar resultado oficial' : 'Lançar resultado oficial'}
              variant="secondary"
              icon="emoji-events"
              onPress={() => router.push({ pathname: '/resultado/[round]', params: { round: String(gp.round) } })}
            />
            {result ? (
              <Button
                title="Remover resultado"
                icon="delete"
                variant="danger"
                onPress={confirmRemove}
                loading={removing}
              />
            ) : null}
          </View>

          {user ? <OthersPalpites gp={gp} currentUserId={user.id} /> : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 40 },
  title: { color: colors.text, fontSize: 26, fontWeight: '900' },
  meta: { color: colors.muted, fontSize: 13, marginTop: 4, marginBottom: 12 },
  note: { color: colors.yellow, fontSize: 13, marginBottom: 12 },
  lockedText: { color: colors.text, fontSize: 13, flex: 1 },
  lockedInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.card,
    borderRadius: radius,
    padding: 12,
    marginBottom: 14,
    fontSize: 13,
  },
  actions: { gap: 12, marginTop: 4 },
});
