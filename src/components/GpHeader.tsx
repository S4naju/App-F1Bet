import { StyleSheet, Text, View } from 'react-native';

import { CircuitImage } from '@/components/CircuitImage';
import { Flag } from '@/components/Flag';
import { colors } from '@/constants/theme';
import { formatRange } from '@/data/f1';
import { GrandPrix } from '@/types';

/** Topo das telas do GP: bandeira, nome, datas e traçado do circuito. */
export function GpHeader({ gp }: { gp: GrandPrix }) {
  return (
    <View style={{ marginBottom: 12 }}>
      <View style={styles.titleRow}>
        <Flag code={gp.code} emoji={gp.flag} width={42} />
        <Text style={styles.title}>GP {gp.name}</Text>
      </View>
      <Text style={styles.meta}>
        Etapa {gp.round} · {gp.circuit} · {formatRange(gp)}
        {gp.sprint ? ' · Sprint' : ''}
      </Text>
      {gp.note ? <Text style={styles.note}>{gp.note}</Text> : null}
      <CircuitImage slug={gp.slug} style={styles.circuit} />
    </View>
  );
}

const styles = StyleSheet.create({
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { color: colors.text, fontSize: 26, fontWeight: '900', flexShrink: 1 },
  meta: { color: colors.muted, fontSize: 13, marginTop: 6 },
  note: { color: colors.yellow, fontSize: 13, marginTop: 6 },
  circuit: { height: 190, marginTop: 12 },
});
