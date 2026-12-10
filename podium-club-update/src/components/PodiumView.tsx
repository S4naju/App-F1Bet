import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';
import { getDriver, getTeam } from '@/data/f1';

const lastName = (name: string) => name.split(' ').slice(-1)[0];

type Props = { podium: [string, string, string]; title?: string };

/** Pódio no formato real: 2º - 1º - 3º, com a cor da equipe de cada piloto. */
export function PodiumView({ podium, title }: Props) {
  const order = [1, 0, 2];
  return (
    <View style={{ marginTop: 6 }}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      <View style={styles.row}>
        {order.map((i) => {
          const driver = getDriver(podium[i]);
          const team = driver ? getTeam(driver.teamId) : undefined;
          return (
            <View
              key={i}
              style={[styles.slot, i === 0 && styles.first, { borderTopColor: team?.color ?? colors.border }]}
            >
              <Text style={[styles.pos, i === 0 && { color: colors.yellow }]}>{i + 1}º</Text>
              <Text style={styles.name} numberOfLines={1}>
                {driver ? lastName(driver.name) : '---'}
              </Text>
              <Text style={styles.code}>{driver?.code ?? ''}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.muted, fontSize: 11, fontWeight: '800', textTransform: 'uppercase', marginBottom: 2 },
  row: { flexDirection: 'row', gap: 8, marginBottom: 6 },
  slot: {
    flex: 1,
    backgroundColor: colors.bg,
    borderRadius: 8,
    padding: 8,
    alignItems: 'center',
    borderTopWidth: 3,
  },
  first: { backgroundColor: '#1C1A14' },
  pos: { color: colors.muted, fontSize: 11, fontWeight: '900' },
  name: { color: colors.text, fontSize: 13, fontWeight: '800', marginTop: 2 },
  code: { color: colors.muted, fontSize: 11, marginTop: 1 },
});
