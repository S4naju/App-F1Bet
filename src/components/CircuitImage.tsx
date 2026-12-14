import { Image, StyleSheet, View, ViewStyle } from 'react-native';

import { CIRCUIT_IMAGES, CIRCUIT_LINES } from '@/data/circuitImages';

type Props = { slug: string; style?: ViewStyle; variant?: 'map' | 'line' };

/** Traçado do circuito (fundo branco para destacar no tema escuro). Não renderiza se não houver imagem. */
export function CircuitImage({ slug, style, variant = 'map' }: Props) {
  if (variant === 'line') {
    const line = CIRCUIT_LINES[slug];
    if (line) return <Image source={line} style={[styles.line, style as object]} resizeMode="contain" />;
  }
  const source = CIRCUIT_IMAGES[slug];
  if (!source) return null;
  return (
    <View style={[styles.box, style]}>
      <Image source={source} style={styles.image} resizeMode="contain" />
    </View>
  );
}

export const hasCircuitImage = (slug: string) => !!CIRCUIT_IMAGES[slug];

const styles = StyleSheet.create({
  box: { backgroundColor: '#FFFFFF', borderRadius: 12, overflow: 'hidden', padding: 6 },
  line: { width: '100%', height: '100%' },
  image: { width: '100%', height: '100%' },
});
