import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Switch, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { colors, radius } from '@/constants/theme';
import { useClock } from '@/contexts/ClockContext';
import { usePalpites } from '@/contexts/PalpitesContext';
import { CALENDAR, getNextGp } from '@/data/f1';
import { useAccent } from '@/hooks/useAccent';
import { dayAfter, eveOf } from '@/services/demoClock';
import { formatLongDate, success, warning } from '@/utils/helpers';
import { randomValues, toFields } from '@/utils/predictionForm';

/**
 * Painel do modo demonstração (Perfil). Liga uma data simulada na véspera do
 * próximo GP e permite "correr" o GP para mostrar a apuração e o ranking ao vivo.
 */
export function DemoModeCard() {
  const router = useRouter();
  const { accent } = useAccent();
  const { demoDate, now, setDemoDate } = useClock();
  const { results, saveResult } = usePalpites();
  const [busy, setBusy] = useState(false);

  const nextGp = demoDate ? getNextGp(now()) : undefined;

  async function toggle(enabled: boolean) {
    try {
      const firstOpenGp = getNextGp() ?? CALENDAR[0];
      await setDemoDate(enabled ? eveOf(firstOpenGp) : null);
      success();
    } catch (e) {
      warning();
      Alert.alert('Modo demonstração', e instanceof Error ? e.message : 'Não foi possível alterar.');
    }
  }

  /** Lança um resultado (se ainda não houver) e avança a data para depois da corrida. */
  async function simulateRace() {
    if (!nextGp) return;
    try {
      setBusy(true);
      if (!results[nextGp.round]) {
        await saveResult(nextGp.round, toFields(randomValues(nextGp.sprint), nextGp.sprint));
      }
      await setDemoDate(dayAfter(nextGp));
      success();
      router.push({ pathname: '/gp/[round]', params: { round: String(nextGp.round) } });
    } catch (e) {
      warning();
      Alert.alert('Simular corrida', e instanceof Error ? e.message : 'Não foi possível simular a corrida.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Modo demonstração</Text>
          <Text style={styles.text}>
            Simula a data na véspera do próximo GP para apresentar o app fora da temporada.
          </Text>
        </View>
        <Switch
          value={!!demoDate}
          onValueChange={toggle}
          trackColor={{ true: accent, false: colors.border }}
        />
      </View>

      {demoDate ? (
        <View style={styles.body}>
          <Text style={styles.text}>
            Data simulada: <Text style={styles.strong}>{formatLongDate(demoDate)}</Text>
          </Text>
          {nextGp ? (
            <Button
              title={`Simular corrida: GP ${nextGp.name}`}
              icon="sports-score"
              variant="secondary"
              onPress={simulateRace}
              loading={busy}
            />
          ) : (
            <Text style={styles.text}>Temporada encerrada: desligue e ligue o modo para recomeçar.</Text>
          )}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border,
    borderRadius: radius,
    padding: 14,
    marginBottom: 16,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  body: { gap: 10, marginTop: 12 },
  title: { color: colors.text, fontWeight: '800', fontSize: 15 },
  text: { color: colors.muted, fontSize: 12, marginTop: 2, lineHeight: 17 },
  strong: { color: colors.text, fontWeight: '700' },
});
