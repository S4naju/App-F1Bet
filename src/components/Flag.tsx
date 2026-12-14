import { useState } from 'react';
import { Image, StyleSheet, Text } from 'react-native';

import { colors } from '@/constants/theme';

type Props = { code: string; emoji: string; width?: number; round?: boolean };

/** Bandeira do país (imagem). Se não carregar (sem internet), usa o emoji. */
export function Flag({ code, emoji, width = 36, round = false }: Props) {
  const [failed, setFailed] = useState(false);
  const height = round ? width : Math.round((width * 2) / 3);

  if (failed) {
    return <Text style={{ fontSize: width * 0.75 }}>{emoji}</Text>;
  }
  return (
    <Image
      source={{ uri: `https://flagcdn.com/w160/${code}.png` }}
      style={[styles.flag, { width, height }, round && { borderRadius: width / 2 }]}
      resizeMode="cover"
      onError={() => setFailed(true)}
      accessibilityIgnoresInvertColors
    />
  );
}

const styles = StyleSheet.create({
  flag: {
    borderRadius: 3,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    backgroundColor: colors.cardAlt,
  },
});
