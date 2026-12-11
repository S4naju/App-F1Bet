import { StyleSheet, Text, View } from 'react-native';

import { colors, radius } from '@/constants/theme';
import { ScoreResult } from '@/services/scoring';

export function ScoreBreakdown({ score }: { score: ScoreResult }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Sua pontuação neste GP</Text>
      {score.lines.map((l) => (
        <View key={l.label} style={styles.row}>
          <Text style={styles.label}>{l.label}</Text>
          <Text style={[styles.points, l.points > 0 && { color: colors.green }]}>+{l.points}</Text>
        </View>
      ))}
      <View style={styles.divider} />
      <View style={styles.row}>
        <Text style={styles.label}>Base × confiança (×{String(score.multiplier).replace('.', ',')})</Text>
        <Text style={styles.points}>{Math.round(score.base * score.multiplier)}</Text>
      </View>
      {score.penalty > 0 ? (
        <View style={styles.row}>
          <Text style={styles.label}>Penalidade de confiança alta</Text>
          <Text style={[styles.points, { color: colors.danger }]}>-{score.penalty}</Text>
        </View>
      ) : null}
      <View style={styles.row}>
        <Text style={styles.total}>Total</Text>
        <Text style={styles.total}>{score.total} pts</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: radius, padding: 14, marginBottom: 16 },
  title: { color: colors.text, fontWeight: '800', fontSize: 15, marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 },
  label: { color: colors.muted, fontSize: 14 },
  points: { color: colors.muted, fontSize: 14, fontWeight: '700' },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 6 },
  total: { color: colors.text, fontSize: 16, fontWeight: '800' },
});
