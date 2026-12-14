import { Image, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';
import { readableOn } from '@/utils/color';

type Props = { name: string; uri?: string; size?: number; color?: string };

export function Avatar({ name, uri, size = 40, color = colors.red }: Props) {
  const dimension = { width: size, height: size, borderRadius: size / 2 };
  if (uri) return <Image source={{ uri }} style={dimension} />;
  return (
    <View style={[styles.fallback, dimension, { backgroundColor: color }]}>
      <Text style={[styles.initial, { fontSize: size * 0.42, color: readableOn(color) }]}>
        {name.charAt(0).toUpperCase()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fallback: { alignItems: 'center', justifyContent: 'center' },
  initial: { fontWeight: '800' },
});
