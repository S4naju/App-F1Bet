import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';
import { TEAMS } from '@/data/f1';
import { tap } from '@/utils/helpers';

type Props = { value: string; onChange: (teamId: string) => void; label?: string };

/** Escolha da escuderia favorita: define a cor de destaque do app. */
export function TeamPicker({ value, onChange, label = 'Escuderia favorita' }: Props) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.grid}>
        {TEAMS.map((team) => {
          const active = team.id === value;
          return (
            <Pressable
              key={team.id}
              onPress={() => {
                tap();
                onChange(team.id);
              }}
              style={[styles.chip, active && { borderColor: team.color, backgroundColor: colors.cardAlt }]}
            >
              <View style={[styles.dot, { backgroundColor: team.color }]} />
              <Text style={styles.text}>{team.name}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 14 },
  label: { color: colors.muted, fontSize: 13, marginBottom: 6, fontWeight: '600' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 6 },
  text: { color: colors.text, fontSize: 12, fontWeight: '600' },
});
