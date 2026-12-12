import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius } from '@/constants/theme';
import { CONFIDENCE_LABEL, SCORING } from '@/services/scoring';
import { Confidence } from '@/types';
import { tap } from '@/utils/helpers';
import { Icon } from '@/components/Icon';

const OPTIONS: Confidence[] = [1, 2, 3];

type Props = {
  value: Confidence;
  onChange: (c: Confidence) => void;
  disabled?: boolean;
  /** Fichas Douradas ainda disponíveis (não conta o palpite sendo editado). */
  goldenLeft: number;
};

export function ConfidencePicker({ value, onChange, disabled, goldenLeft }: Props) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Nível de confiança</Text>
      <View style={styles.row}>
        {OPTIONS.map((c) => {
          const active = c === value;
          const golden = c === 3;
          const noChips = golden && goldenLeft <= 0;
          const blocked = disabled || noChips;
          return (
            <Pressable
              key={c}
              disabled={blocked}
              onPress={() => {
                tap();
                onChange(c);
              }}
              style={[
                styles.option,
                active && (golden ? styles.activeGold : styles.active),
                blocked && { opacity: noChips && !disabled ? 0.4 : 0.6 },
              ]}
            >
              <View style={styles.titleRow}>
                {golden ? <Icon name="star" size={15} color={colors.yellow} /> : null}
                <Text style={styles.title}>{CONFIDENCE_LABEL[c]}</Text>
              </View>
              <Text style={[styles.mult, golden && { color: colors.yellow }]}>
                ×{String(SCORING.multiplier[c]).replace('.', ',')}
              </Text>
              <Text style={styles.hint}>
                {golden ? `${goldenLeft}/${SCORING.maxGoldenChips} fichas` : c === 1 ? 'Seguro' : 'Equilibrado'}
              </Text>
            </Pressable>
          );
        })}
      </View>
      {value === 3 ? (
        <Text style={styles.warn}>
          ★ Ficha Dourada: dobra seus pontos, mas só dá para usar {SCORING.maxGoldenChips} por temporada. Se
          você somar menos de {SCORING.highConfidenceThreshold} pontos base, perde{' '}
          {SCORING.highConfidencePenalty}.
        </Text>
      ) : goldenLeft <= 0 ? (
        <Text style={styles.warn}>Você já usou todas as Fichas Douradas da temporada.</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 14 },
  label: { color: colors.muted, fontSize: 13, marginBottom: 6, fontWeight: '600' },
  row: { flexDirection: 'row', gap: 8 },
  option: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 10,
  },
  active: { borderColor: colors.red, backgroundColor: 'rgba(225,6,0,0.15)' },
  activeGold: { borderColor: colors.yellow, backgroundColor: 'rgba(245,197,24,0.15)' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  title: { color: colors.text, fontWeight: '700', fontSize: 14 },
  mult: { color: colors.text, fontWeight: '800', fontSize: 16, marginVertical: 2 },
  hint: { color: colors.muted, fontSize: 11 },
  warn: { color: colors.yellow, fontSize: 12, marginTop: 8, lineHeight: 17 },
});
