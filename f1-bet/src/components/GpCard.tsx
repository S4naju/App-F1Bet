import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CircuitImage } from '@/components/CircuitImage';
import { Flag } from '@/components/Flag';
import { Icon } from '@/components/Icon';
import { colors, radius } from '@/constants/theme';
import { formatRange } from '@/data/f1';
import { GrandPrix } from '@/types';

type Props = {
  gp: GrandPrix;
  status?: { label: string; color: string };
  onPress: () => void;
};

export function GpCard({ gp, status, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && { opacity: 0.8 }]}>
      <View style={styles.round}>
        <Text style={styles.roundText}>{String(gp.round).padStart(2, '0')}</Text>
      </View>
      <Flag code={gp.code} emoji={gp.flag} width={36} />
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{gp.name}</Text>
        <Text style={styles.meta}>
          {gp.circuit} · {formatRange(gp)}
        </Text>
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
      <CircuitImage slug={gp.slug} style={styles.thumb} />
      <Icon name="chevron-right" size={24} color={colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.card,
    borderRadius: radius,
    padding: 12,
    marginBottom: 10,
  },
  round: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.cardAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundText: { color: colors.muted, fontWeight: '800', fontSize: 12 },
  name: { color: colors.text, fontSize: 16, fontWeight: '700' },
  meta: { color: colors.muted, fontSize: 12, marginTop: 2 },
  badges: { flexDirection: 'row', gap: 6, marginTop: 6 },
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
  thumb: { width: 64, height: 40, padding: 2, borderRadius: 8 },
});
