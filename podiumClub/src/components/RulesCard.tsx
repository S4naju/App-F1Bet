import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { colors, radius } from '@/constants/theme';
import { GP_POINTS, SPRINT_POINTS } from '@/data/f1';
import { SCORING } from '@/services/scoring';

function PointsRow({ title, values }: { title: string; values: number[] }) {
  return (
    <View style={{ marginTop: 10 }}>
      <Text style={styles.sub}>{title}</Text>
      <View style={styles.grid}>
        {values.map((pts, i) => (
          <View key={i} style={styles.cell}>
            <Text style={styles.pos}>{i + 1}º</Text>
            <Text style={styles.pts}>{pts}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export function RulesCard() {
  const [open, setOpen] = useState(false);
  return (
    <View style={styles.card}>
      <Pressable onPress={() => setOpen((o) => !o)} style={styles.header}>
        <Text style={styles.title}>Como funciona a pontuação</Text>
        <Icon name={open ? 'expand-less' : 'expand-more'} size={26} color={colors.muted} />
      </Pressable>
      {open ? (
        <View>
          <Text style={styles.text}>• Pole position: {SCORING.pole} pts</Text>
          <Text style={styles.text}>
            • Pódio: {SCORING.podiumExact} pts por posição exata, {SCORING.podiumWrongPlace} pts se o piloto
            está no pódio em outra posição
          </Text>
          <Text style={styles.text}>• Volta mais rápida: {SCORING.fastestLap} pts</Text>
          <Text style={styles.text}>• Piloto do Dia: {SCORING.driverOfDay} pts</Text>
          <Text style={styles.text}>• Pole da Sprint (Sprint Qualifying): {SCORING.sprintPole} pts</Text>
          <Text style={styles.text}>
            • Pódio da Sprint: {SCORING.sprintPodiumExact} pts por posição exata, {SCORING.sprintPodiumWrongPlace} pt
            se o piloto está no pódio em outra posição
          </Text>
          <Text style={styles.text}>
            • Confiança: ×1 (baixa), ×1,5 (média) ou ×2 (alta). A alta é a ★ Ficha Dourada: só{' '}
            {SCORING.maxGoldenChips} por temporada, e com menos de {SCORING.highConfidenceThreshold} pontos
            base ela custa {SCORING.highConfidencePenalty}.
          </Text>
          <PointsRow title="Pontos oficiais do campeonato – Grande Prêmio" values={GP_POINTS} />
          <PointsRow title="Pontos oficiais do campeonato – Sprint" values={SPRINT_POINTS} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: radius, padding: 14, marginBottom: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: colors.text, fontWeight: '800', fontSize: 15 },
  text: { color: colors.muted, fontSize: 13, marginTop: 8, lineHeight: 18 },
  sub: { color: colors.text, fontWeight: '700', fontSize: 13, marginBottom: 6 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  cell: {
    backgroundColor: colors.cardAlt,
    borderRadius: 8,
    paddingVertical: 4,
    minWidth: 44,
    alignItems: 'center',
  },
  pos: { color: colors.muted, fontSize: 10 },
  pts: { color: colors.yellow, fontWeight: '800', fontSize: 14 },
});
