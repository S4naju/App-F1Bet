import { StyleSheet, View } from 'react-native';

type Props = { rows?: number; cols?: number; cell?: number; opacity?: number };

/** Faixa quadriculada (bandeira de chegada) usada como detalhe visual. */
export function CheckeredStripe({ rows = 2, cols = 24, cell = 8, opacity = 0.9 }: Props) {
  return (
    <View style={[styles.wrapper, { opacity }]} accessibilityElementsHidden importantForAccessibility="no">
      {Array.from({ length: rows }).map((_, r) => (
        <View key={r} style={styles.row}>
          {Array.from({ length: cols }).map((__, c) => (
            <View
              key={c}
              style={{ width: cell, height: cell, backgroundColor: (r + c) % 2 === 0 ? '#FFFFFF' : 'transparent' }}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { overflow: 'hidden' },
  row: { flexDirection: 'row' },
});
