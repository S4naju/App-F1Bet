import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

import { Icon, IconName } from '@/components/Icon';
import { colors, radius } from '@/constants/theme';
import { useAccent } from '@/hooks/useAccent';

type Props = TextInputProps & { label: string; error?: string; icon?: IconName };

export function TextField({ label, error, icon, secureTextEntry, onFocus, onBlur, ...rest }: Props) {
  const { accent } = useAccent();
  const [hidden, setHidden] = useState(!!secureTextEntry);
  const [focused, setFocused] = useState(false);

  const borderColor = error ? colors.danger : focused ? accent : colors.border;
  const iconColor = error ? colors.danger : focused ? accent : colors.muted;

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputRow, { borderColor }]}>
        {icon ? <Icon name={icon} size={20} color={iconColor} /> : null}
        <TextInput
          {...rest}
          accessibilityLabel={label}
          secureTextEntry={hidden}
          placeholderTextColor={colors.muted}
          selectionColor={accent}
          style={styles.input}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
        />
        {secureTextEntry ? (
          <Pressable
            onPress={() => setHidden((h) => !h)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Mostrar senha' : 'Ocultar senha'}
          >
            <Icon name={hidden ? 'visibility' : 'visibility-off'} size={22} color={colors.muted} />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <View style={styles.errorRow}>
          <Icon name="error-outline" size={14} color={colors.danger} />
          <Text style={styles.error}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 14 },
  label: { color: colors.muted, fontSize: 13, marginBottom: 6, fontWeight: '600' },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1.5,
    paddingHorizontal: 14,
  },
  input: { flex: 1, minWidth: 0, color: colors.text, fontSize: 16, minHeight: 50 },
  errorRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 5 },
  error: { color: colors.danger, fontSize: 12 },
});
