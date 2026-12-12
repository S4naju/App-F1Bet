import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { EmptyState } from '@/components/Feedback';
import { GpCard } from '@/components/GpCard';
import { Screen } from '@/components/Screen';
import { ScreenTitle } from '@/components/ScreenTitle';
import { tap } from '@/utils/helpers';
import { colors } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { usePalpites } from '@/contexts/PalpitesContext';
import { CALENDAR, isLocked } from '@/data/f1';
import { useAccent } from '@/hooks/useAccent';
import { gpStatus } from '@/utils/gpStatus';

type Filter = 'all' | 'open' | 'mine' | 'done';

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'Todos' },
  { key: 'open', label: 'Abertos' },
  { key: 'mine', label: 'Palpitados' },
  { key: 'done', label: 'Apurados' },
];

export default function CalendarScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { accent, onAccent } = useAccent();
  const { palpites, results } = usePalpites();
  const [filter, setFilter] = useState<Filter>('all');

  // Grade responsiva: 1 coluna no celular, 2 em tablet, 3 em telas largas (como no site da F1)
  const { width: screenW } = useWindowDimensions();
  const cols = screenW >= 900 ? 3 : screenW >= 600 ? 2 : 1;
  const GAP = 12;
  const PAD = 16;
  const cardW = Math.floor((screenW - PAD * 2 - GAP * (cols - 1)) / cols);

  const mine = palpites.filter((p) => p.userId === user?.id);
  const hasPalpite = (round: number) => mine.some((p) => p.round === round);
  const progress = Math.round((mine.length / CALENDAR.length) * 100);

  const data = CALENDAR.filter((gp) => {
    const done = !!results[gp.round];
    if (filter === 'open') return !done && !hasPalpite(gp.round) && !isLocked(gp);
    if (filter === 'mine') return hasPalpite(gp.round);
    if (filter === 'done') return done;
    return true;
  });

  return (
    <Screen>
      <FlatList
        data={data}
        key={cols}
        numColumns={cols}
        columnWrapperStyle={cols > 1 ? { gap: GAP } : undefined}
        keyExtractor={(gp) => String(gp.round)}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={{ marginBottom: 12 }}>
            <ScreenTitle
              kicker="24 GPs · 10 Sprints"
              icon="event"
              title="Calendário 2027"
              subtitle="Toque em um GP para palpitar."
            />

            <View style={styles.progressRow}>
              <Text style={styles.progressLabel}>Palpites da temporada</Text>
              <Text style={styles.progressValue}>
                {mine.length}/{CALENDAR.length} ({progress}%)
              </Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${progress}%`, backgroundColor: accent }]} />
            </View>

            <View style={styles.filters}>
              {FILTERS.map((f) => {
                const active = filter === f.key;
                return (
                  <Pressable
                    key={f.key}
                    onPress={() => {
                      tap();
                      setFilter(f.key);
                    }}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    style={[styles.chip, active && { backgroundColor: accent, borderColor: accent }]}
                  >
                    <Text style={[styles.chipText, active && { color: onAccent }]}>{f.label}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        }
        ListEmptyComponent={
          <EmptyState icon="search-off" title="Nenhum GP aqui" text="Nenhuma corrida encontrada para esse filtro." />
        }
        ItemSeparatorComponent={() => <View style={{ height: GAP }} />}
        renderItem={({ item }) => (
          <GpCard
            gp={item}
            width={cardW}
            status={gpStatus(item, hasPalpite(item.round), !!results[item.round])}
            onPress={() => router.push({ pathname: '/gp/[round]', params: { round: String(item.round) } })}
          />
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 32 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between' },
  progressLabel: { color: colors.muted, fontSize: 12, fontWeight: '700' },
  progressValue: { color: colors.text, fontSize: 12, fontWeight: '800' },
  track: {
    height: 6,
    backgroundColor: colors.cardAlt,
    borderRadius: 99,
    marginTop: 6,
    marginBottom: 12,
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: 99 },
  filters: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipText: { color: colors.muted, fontSize: 12, fontWeight: '800' },
});
