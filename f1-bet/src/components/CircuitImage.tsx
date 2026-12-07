import { Image, StyleSheet, View, ViewStyle } from 'react-native';

import { CIRCUIT_IMAGES } from '@/data/circuitImages';

type Props = { slug: string; style?: ViewStyle };

/** Traçado do circuito (fundo branco para destacar no tema escuro). Não renderiza se não houver imagem. */
export function CircuitImage({ slug, style }: Props) {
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
  image: { width: '100%', height: '100%' },
});
