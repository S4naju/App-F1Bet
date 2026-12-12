import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { Icon, IconName } from '@/components/Icon';
import { colors, radius } from '@/constants/theme';
import { useAccent } from '@/hooks/useAccent';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  icon?: IconName;
  loading?: boolean;
  disabled?: boolean;
};

export function Button({ title, onPress, variant = 'primary', icon, loading, disabled }: Props) {
  const { accent, onAccent } = useAccent();
  const inactive = disabled || loading;

  const background = {
    primary: accent,
    secondary: colors.cardAlt,
    danger: 'transparent',
    ghost: 'transparent',
  }[variant];
  const textColor = variant === 'primary' ? onAccent : variant === 'danger' ? colors.danger : colors.text;

  return (
    <Pressable
      onPress={onPress}
      disabled={inactive}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: background },
        variant === 'danger' && styles.dangerBorder,
        variant === 'ghost' && styles.ghostBorder,
        (pressed || inactive) && { opacity: 0.6 },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <>
          {icon ? <Icon name={icon} size={20} color={textColor} /> : null}
          <Text style={[styles.text, { color: textColor }]}>{title}</Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    borderRadius: radius,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  dangerBorder: { borderWidth: 1, borderColor: colors.danger },
  ghostBorder: { borderWidth: 1, borderColor: colors.border },
  text: { fontSize: 16, fontWeight: '700' },
});
