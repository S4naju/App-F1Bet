import { StyleSheet, Text, View } from 'react-native';

import { DriverSelect } from '@/components/DriverSelect';
import { Icon, IconName } from '@/components/Icon';
import { colors } from '@/constants/theme';
import { FormErrors, FormValues } from '@/utils/predictionForm';

type Props = {
  values: FormValues;
  errors: FormErrors;
  sprint: boolean;
  disabled?: boolean;
  onChange: (patch: Partial<FormValues>) => void;
};

type PodiumKey = 'p1' | 'p2' | 'p3' | 'sp1' | 'sp2' | 'sp3';
const GP_SLOTS: PodiumKey[] = ['p1', 'p2', 'p3'];
const SPRINT_SLOTS: PodiumKey[] = ['sp1', 'sp2', 'sp3'];

function SectionTitle({ icon, title, subtitle }: { icon: IconName; title: string; subtitle: string }) {
  return (
    <View style={styles.sectionRow}>
      <Icon name={icon} size={22} color={colors.yellow} />
      <View style={{ flex: 1 }}>
        <Text style={styles.section}>{title}</Text>
        <Text style={styles.hint}>{subtitle}</Text>
      </View>
    </View>
  );
}

/** Campos compartilhados entre o palpite e o resultado oficial. */
export function PredictionForm({ values, errors, sprint, disabled, onChange }: Props) {
  // Escolher um piloto que já está no pódio troca as posições dos dois.
  function setPodium(slots: PodiumKey[], slot: PodiumKey, driverId: string) {
    const patch: Partial<FormValues> = { [slot]: driverId };
    const other = slots.find((s) => s !== slot && values[s] === driverId);
    if (other) patch[other] = values[slot];
    onChange(patch);
  }

  return (
    <View>
      {sprint ? (
        <View style={styles.block}>
          <SectionTitle icon="bolt" title="Sprint · sábado" subtitle="Sprint Qualifying define a pole da Sprint." />
          <DriverSelect
            label="Pole da Sprint"
            value={values.sprintPole}
            error={errors.sprintPole}
            disabled={disabled}
            onChange={(sprintPole) => onChange({ sprintPole })}
          />
          <DriverSelect
            label="Sprint · 1º lugar"
            value={values.sp1}
            error={errors.sp1}
            disabled={disabled}
            onChange={(id) => setPodium(SPRINT_SLOTS, 'sp1', id)}
          />
          <DriverSelect
            label="Sprint · 2º lugar"
            value={values.sp2}
            error={errors.sp2}
            disabled={disabled}
            onChange={(id) => setPodium(SPRINT_SLOTS, 'sp2', id)}
          />
          <DriverSelect
            label="Sprint · 3º lugar"
            value={values.sp3}
            error={errors.sp3}
            disabled={disabled}
            onChange={(id) => setPodium(SPRINT_SLOTS, 'sp3', id)}
          />
        </View>
      ) : null}

      <View style={styles.block}>
        <SectionTitle
          icon="flag"
          title={sprint ? 'Corrida · domingo' : 'Corrida'}
          subtitle="O Qualifying de sábado define a pole da corrida."
        />
        <DriverSelect
          label="Pole position"
          value={values.pole}
          error={errors.pole}
          disabled={disabled}
          onChange={(pole) => onChange({ pole })}
        />
        {!disabled ? (
          <Text style={styles.swapHint}>Escolher um piloto que já está no pódio troca as posições.</Text>
        ) : null}
        <DriverSelect
          label="Pódio · 1º lugar"
          value={values.p1}
          error={errors.p1}
          disabled={disabled}
          onChange={(id) => setPodium(GP_SLOTS, 'p1', id)}
        />
        <DriverSelect
          label="Pódio · 2º lugar"
          value={values.p2}
          error={errors.p2}
          disabled={disabled}
          onChange={(id) => setPodium(GP_SLOTS, 'p2', id)}
        />
        <DriverSelect
          label="Pódio · 3º lugar"
          value={values.p3}
          error={errors.p3}
          disabled={disabled}
          onChange={(id) => setPodium(GP_SLOTS, 'p3', id)}
        />
        <DriverSelect
          label="Volta mais rápida"
          value={values.fastestLap}
          error={errors.fastestLap}
          disabled={disabled}
          onChange={(fastestLap) => onChange({ fastestLap })}
        />
        <DriverSelect
          label="Piloto do Dia"
          value={values.driverOfDay}
          error={errors.driverOfDay}
          disabled={disabled}
          onChange={(driverOfDay) => onChange({ driverOfDay })}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  block: { marginBottom: 6 },
  sectionRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10, marginTop: 4 },
  section: { color: colors.text, fontSize: 16, fontWeight: '800' },
  hint: { color: colors.muted, fontSize: 12, marginTop: 1 },
  swapHint: { color: colors.muted, fontSize: 12, marginBottom: 8, marginTop: -4 },
});
