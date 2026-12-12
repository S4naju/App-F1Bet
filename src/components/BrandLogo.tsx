import { Image, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';

type Props = { size?: number; showName?: boolean; tagline?: string };

/** Logo do app (mesmo desenho do ícone) com o nome "Podium Club". */
export function BrandLogo({ size = 72, showName = true, tagline }: Props) {
  return (
    <View style={styles.wrapper}>
      <Image
        source={require('../../assets/images/icon.png')}
        style={{ width: size, height: size, borderRadius: size * 0.24 }}
        accessibilityLabel="Logo do Podium Club"
      />
      {showName ? (
        <View style={{ flexShrink: 1 }}>
          <Text style={styles.name}>
            PODIUM <Text style={{ color: colors.red }}>CLUB</Text>
          </Text>
          {tagline ? <Text style={styles.tagline}>{tagline}</Text> : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  name: { color: colors.text, fontSize: 28, fontWeight: '900', fontStyle: 'italic', letterSpacing: 0.5 },
  tagline: { color: colors.muted, fontSize: 12, fontWeight: '700', letterSpacing: 1, marginTop: 2 },
});
