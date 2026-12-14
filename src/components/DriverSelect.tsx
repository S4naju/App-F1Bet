import { useMemo, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon } from '@/components/Icon';
import { colors, radius } from '@/constants/theme';
import { DRIVERS, getDriver, getTeam, TEAMS } from '@/data/f1';
import { useAccent } from '@/hooks/useAccent';
import { normalizeText, tap } from '@/utils/helpers';

type Props = {
  label: string;
  value: string;
  onChange: (driverId: string) => void;
  error?: string;
  disabled?: boolean;
};

export function DriverSelect({ label, value, onChange, error, disabled }: Props) {
  const { accent } = useAccent();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [teamFilter, setTeamFilter] = useState('all');

  const driver = value ? getDriver(value) : undefined;
  const team = driver ? getTeam(driver.teamId) : undefined;

  const data = useMemo(() => {
    const q = normalizeText(query.trim());
    return DRIVERS.filter((d) => {
      if (teamFilter !== 'all' && d.teamId !== teamFilter) return false;
      if (!q) return true;
      const teamName = getTeam(d.teamId)?.name ?? '';
      return [d.name, d.code, teamName].some((field) => normalizeText(field).includes(q));
    });
  }, [query, teamFilter]);

  function openSheet() {
    setQuery('');
    setTeamFilter('all');
    setOpen(true);
  }

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        disabled={disabled}
        onPress={openSheet}
        style={[styles.field, !!error && styles.fieldError, disabled && { opacity: 0.6 }]}
      >
        {driver && team ? (
          <>
            <View style={[styles.bar, { backgroundColor: team.color }]} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{driver.name}</Text>
              <Text style={styles.team}>{team.name}</Text>
            </View>
          </>
        ) : (
          <Text style={styles.placeholder}>Selecionar piloto</Text>
        )}
        {!disabled ? <Icon name="expand-more" size={24} color={colors.muted} /> : null}
      </Pressable>
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Modal visible={open} animationType="slide" transparent onRequestClose={() => setOpen(false)}>
        <KeyboardAvoidingView
          style={styles.backdrop}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <SafeAreaView edges={['bottom']} style={styles.sheet}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>{label}</Text>
              <Pressable onPress={() => setOpen(false)} hitSlop={10}>
                <Icon name="close" size={26} color={accent} />
              </Pressable>
            </View>

            <View style={styles.searchRow}>
              <Icon name="search" size={22} color={colors.muted} />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Buscar por nome, sigla ou equipe..."
                placeholderTextColor={colors.muted}
                style={styles.search}
                autoCorrect={false}
              />
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.filters}
              contentContainerStyle={styles.filtersContent}
              keyboardShouldPersistTaps="handled"
            >
              {[{ id: 'all', name: 'Todas', color: colors.muted }, ...TEAMS].map((t) => {
                const active = teamFilter === t.id;
                return (
                  <Pressable
                    key={t.id}
                    onPress={() => {
                      tap();
                      setTeamFilter(t.id);
                    }}
                    style={[styles.filterChip, active && { borderColor: t.color, backgroundColor: colors.cardAlt }]}
                  >
                    <Text style={styles.filterText}>{t.name}</Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            <FlatList
              data={data}
              keyExtractor={(d) => d.id}
              keyboardShouldPersistTaps="handled"
              ListEmptyComponent={<Text style={styles.empty}>Nenhum piloto encontrado.</Text>}
              renderItem={({ item }) => {
                const t = getTeam(item.teamId);
                return (
                  <Pressable
                    onPress={() => {
                      tap();
                      onChange(item.id);
                      setOpen(false);
                    }}
                    style={styles.row}
                  >
                    <View style={[styles.bar, { backgroundColor: t?.color }]} />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.name}>{item.name}</Text>
                      <Text style={styles.team}>{t?.name}</Text>
                    </View>
                    <Text style={styles.code}>{item.code}</Text>
                    {item.id === value ? <Icon name="check" size={22} color={colors.green} /> : null}
                  </Pressable>
                );
              }}
            />
          </SafeAreaView>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const CHIP_HEIGHT = 34;

const styles = StyleSheet.create({
  wrapper: { marginBottom: 14 },
  label: { color: colors.muted, fontSize: 13, marginBottom: 6, fontWeight: '600' },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    minHeight: 54,
  },
  fieldError: { borderColor: colors.danger },
  bar: { width: 4, height: 30, borderRadius: 2 },
  name: { color: colors.text, fontSize: 15, fontWeight: '600' },
  team: { color: colors.muted, fontSize: 12 },
  placeholder: { flex: 1, color: colors.muted, fontSize: 15 },
  error: { color: colors.danger, fontSize: 12, marginTop: 4 },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.bg,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: '80%',
    paddingHorizontal: 16,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  sheetTitle: { color: colors.text, fontSize: 17, fontWeight: '700' },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
  },
  search: { flex: 1, color: colors.text, minHeight: 46, fontSize: 15 },
  // Altura fixa: sem ela a lista de pilotos (flex) espreme a faixa de equipes na web.
  filters: { flexGrow: 0, flexShrink: 0, height: CHIP_HEIGHT, marginVertical: 10 },
  filtersContent: { alignItems: 'center' },
  filterChip: {
    height: CHIP_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 6,
  },
  filterText: { color: colors.text, fontSize: 12, fontWeight: '700' },
  empty: { color: colors.muted, textAlign: 'center', marginTop: 24 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  code: { color: colors.muted, fontSize: 13, fontWeight: '700' },
});
