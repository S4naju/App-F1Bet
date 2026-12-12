import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Icon, IconName } from '@/components/Icon';
import { colors, font } from '@/constants/theme';
import { useAccent } from '@/hooks/useAccent';

type Props = {
  title: string;
  kicker?: string;
  subtitle?: string;
  icon?: IconName;
  right?: ReactNode;
};

/** Cabeçalho padrão das abas: faixa de velocidade, rótulo, título e subtítulo. */
export function ScreenTitle({ title, kicker, subtitle, icon, right }: Props) {
  const { accent } = useAccent();
  return (
    <View style={styles.wrapper}>
      <View style={styles.kickerRow}>
        <View style={styles.speed}>
          <View style={[styles.bar, { backgroundColor: accent, width: 22 }]} />
          <View style={[styles.bar, { backgroundColor: accent, width: 14, opacity: 0.7 }]} />
          <View style={[styles.bar, { backgroundColor: accent, width: 8, opacity: 0.45 }]} />
        </View>
        {icon ? <Icon name={icon} size={14} color={accent} /> : null}
        {kicker ? <Text style={[styles.kicker, { color: accent }]}>{kicker.toUpperCase()}</Text> : null}
      </View>
      <View style={styles.titleRow}>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
        {right}
      </View>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 16 },
  kickerRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  speed: { gap: 2 },
  bar: { height: 3, borderRadius: 2, transform: [{ skewX: '-20deg' }] },
  kicker: { ...font.kicker },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { ...font.title, color: colors.text, flex: 1 },
  subtitle: { ...font.subtitle, color: colors.muted, marginTop: 4 },
});
