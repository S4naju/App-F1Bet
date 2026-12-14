import { StyleSheet, Text, View } from 'react-native';

import { PodiumView } from '@/components/PodiumView';
import { colors } from '@/constants/theme';
import { getDriver } from '@/data/f1';
import { CONFIDENCE_LABEL, scorePalpite } from '@/services/scoring';
import { OfficialResult, Palpite } from '@/types';

const code = (id?: string) => (id ? getDriver(id)?.code ?? '---' : '---');

type Props = { palpite: Palpite; result?: OfficialResult };

/** Resumo somente leitura de um palpite: confiança, pódios, voltas e pontos (se apurado). */
export function PalpiteSummary({ palpite: p, result }: Props) {
  const score = result ? scorePalpite(p, result) : undefined;
  const golden = p.confidence === 3;
  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <Text style={[styles.muted, golden && { color: colors.yellow }]}>
          {golden ? 'Ficha Dourada (×2)' : `Confiança ${CONFIDENCE_LABEL[p.confidence]}`}
        </Text>
        <Text style={[styles.points, score && { color: score.total >= 0 ? colors.green : colors.danger }]}>
          {score ? `${score.total} pts` : 'Aguardando resultado'}
        </Text>
      </View>
      {p.sprintPodium ? (
        <PodiumView podium={p.sprintPodium} title={`Sprint · pole ${code(p.sprintPole)}`} />
      ) : null}
      <PodiumView
        podium={p.podium}
        title={p.sprintPodium ? `Corrida · pole ${code(p.pole)}` : `Pole ${code(p.pole)}`}
      />
      <Text style={styles.muted}>
        Volta rápida: {code(p.fastestLap)} · Piloto do Dia: {code(p.driverOfDay)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  muted: { color: colors.muted, fontSize: 12, lineHeight: 17 },
  points: { color: colors.muted, fontWeight: '800', fontSize: 13 },
});
