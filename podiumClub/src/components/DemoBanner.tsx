import { StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { colors, radius } from '@/constants/theme';
import { formatLongDate } from '@/utils/helpers';

/** Aviso de que o app está usando uma data simulada (modo demonstração). */
export function DemoBanner({ date }: { date: Date }) {
  return (
    <View style={styles.banner}>
      <Icon name="science" size={18} color={colors.yellow} />
      <Text style={styles.text}>
        Modo demonstração · data simulada: <Text style={styles.date}>{formatLongDate(date)}</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.yellow,
    borderRadius: radius,
    padding: 10,
    marginBottom: 12,
  },
  text: { flex: 1, color: colors.muted, fontSize: 12 },
  date: { color: colors.text, fontWeight: '700' },
});
