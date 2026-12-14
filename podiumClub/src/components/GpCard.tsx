import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CircuitImage } from '@/components/CircuitImage';
import { Flag } from '@/components/Flag';
import { Icon } from '@/components/Icon';
import { colors } from '@/constants/theme';
import { formatCardRange } from '@/data/f1';
import { GrandPrix } from '@/types';

type Props = {
  gp: GrandPrix;
  status?: { label: string; color: string };
  onPress: () => void;
  width?: number;
};

/** Cartão do calendário no estilo do site da Fórmula 1 (fundo preto, traçado do circuito em branco). */
export function GpCard({ gp, status, onPress, width }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Rodada ${gp.round}, ${gp.name}, ${formatCardRange(gp)}`}
      style={({ pressed }) => [styles.card, width ? { width } : { alignSelf: 'stretch' }, pressed && { opacity: 0.8 }]}
    >
      <View style={styles.top}>
        <Text style={styles.round}>ROUND {gp.round}</Text>
        <View style={styles.badges}>
          {gp.sprint ? (
            <View style={styles.sprint}>
              <Icon name="bolt" size={11} color={colors.text} />
              <Text style={styles.sprintText}>SPRINT</Text>
            </View>
          ) : null}
          {status ? (
            <View style={[styles.status, { borderColor: status.color }]}>
              <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
            </View>
          ) : null}
        </View>
      </View>

      <View style={styles.titleRow}>
        <Flag code={gp.code} emoji={gp.flag} width={30} round />
        <Text style={styles.name} numberOfLines={1}>
          {gp.name}
        </Text>
      </View>
      <Text style={styles.race} numberOfLines={2}>
        {gp.raceTitle}
      </Text>

      <View style={styles.bottom}>
        <Text style={styles.dates}>{formatCardRange(gp)}</Text>
        <CircuitImage slug={gp.slug} variant="line" style={styles.circuit} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#000000',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1E1E28',
    padding: 14,
    minHeight: 190,
  },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  round: { color: colors.text, fontSize: 11, fontWeight: '800', letterSpacing: 0.8 },
  badges: { flexDirection: 'row', gap: 6 },
  sprint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    backgroundColor: colors.red,
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  sprintText: { color: colors.text, fontSize: 10, fontWeight: '800' },
  status: { borderWidth: 1, borderRadius: 4, paddingHorizontal: 6, paddingVertical: 1 },
  statusText: { fontSize: 10, fontWeight: '700' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12 },
  name: { flex: 1, color: colors.text, fontSize: 22, fontWeight: '900' },
  race: { color: colors.muted, fontSize: 10, fontWeight: '700', letterSpacing: 0.4, marginTop: 6, lineHeight: 14 },
  bottom: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 12 },
  dates: { color: colors.text, fontSize: 15, fontWeight: '900' },
  circuit: { width: 96, height: 58 },
});
