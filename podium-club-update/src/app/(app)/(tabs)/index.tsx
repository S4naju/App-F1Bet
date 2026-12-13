import { useRouter } from 'expo-router';
import { useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { EmptyState, ErrorBanner, Loading } from '@/components/Feedback';
import { Screen } from '@/components/Screen';
import { colors, radius } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { useClock } from '@/contexts/ClockContext';
import { usePalpites } from '@/contexts/PalpitesContext';
import { daysUntil, formatRange, getNextGp, isLocked } from '@/data/f1';
import { useAccent } from '@/hooks/useAccent';
import { useGoldenChips } from '@/hooks/useGoldenChips';
import { useRanking } from '@/hooks/useRanking';
import { CircuitImage } from '@/components/CircuitImage';
import { DemoBanner } from '@/components/DemoBanner';
import { Flag } from '@/components/Flag';
import { Icon } from '@/components/Icon';

const MEDAL_COLORS = ['#F5C518', '#C0C0C0', '#CD7F32'];

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { accent, team } = useAccent();
  const { palpites, results, loading, error, reload } = usePalpites();
  const { now, demoDate } = useClock();
  const ranking = useRanking();
  const golden = useGoldenChips();
  const [refreshing, setRefreshing] = useState(false);

  if (loading) {
    return (
      <Screen>
        <Loading message="Carregando seu bolão..." />
      </Screen>
    );
  }

  const today = now();
  const next = getNextGp(today);
  const mine = palpites.filter((p) => p.userId === user?.id);
  const myPalpite = next ? mine.find((p) => p.round === next.round) : undefined;
  const myRow = ranking.find((r) => r.user.id === user?.id);
  const position = ranking.findIndex((r) => r.user.id === user?.id) + 1;
  const locked = next ? isLocked(next, today) || !!results[next.round] : false;
  const days = next ? daysUntil(next, today) : 0;

  async function onRefresh() {
    setRefreshing(true);
    await reload();
    setRefreshing(false);
  }

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={accent} />}
      >
        <Text style={styles.hello}>Olá, {user?.name.split(' ')[0]}</Text>
        <Text style={styles.sub}>
          {team ? `Escuderia ${team.name} · ` : ''}Temporada 2027 · 24 GPs · 10 Sprints
        </Text>

        {demoDate ? <DemoBanner date={demoDate} /> : null}
        {error ? <ErrorBanner message={error} onRetry={reload} /> : null}

        {next ? (
          <View style={[styles.hero, { borderLeftColor: accent }]}>
            <Text style={[styles.heroLabel, { color: accent }]}>PRÓXIMO GP · ETAPA {next.round}</Text>
            <View style={styles.heroTitleRow}>
              <Flag code={next.code} emoji={next.flag} width={44} />
              <Text style={styles.heroTitle}>{next.name}</Text>
            </View>
            <Text style={styles.heroMeta}>
              {next.circuit} · {formatRange(next)}
              {next.sprint ? ' · Sprint' : ''}
            </Text>
            <CircuitImage slug={next.slug} style={styles.heroCircuit} />
            <Text style={styles.countdown}>
              {days > 0 ? `Faltam ${days} ${days === 1 ? 'dia' : 'dias'}` : 'Fim de semana em andamento'}
            </Text>
            <Button
              title={locked ? 'Ver palpite' : myPalpite ? 'Editar palpite' : 'Fazer palpite'}
              onPress={() =>
                router.push({ pathname: '/gp/[round]', params: { round: String(next.round) } })
              }
            />
          </View>
        ) : (
          <EmptyState icon="flag" title="Temporada encerrada" text="Todos os GPs de 2027 já aconteceram." />
        )}

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{myRow?.points ?? 0}</Text>
            <Text style={styles.statLabel}>Pontos</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{position > 0 ? `${position}º` : '-'}</Text>
            <Text style={styles.statLabel}>Posição</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{mine.length}</Text>
            <Text style={styles.statLabel}>Palpites</Text>
          </View>
          <View style={styles.stat}>
            <View style={styles.starRow}><Icon name="star" size={20} color={colors.yellow} /><Text style={styles.statValue}>{golden.left}</Text></View>
            <Text style={styles.statLabel}>Fichas</Text>
          </View>
        </View>

        <Text style={styles.section}>Líderes do bolão</Text>
        {ranking.slice(0, 3).map((row, i) => (
          <View key={row.user.id} style={styles.leader}>
            <Icon name="emoji-events" size={26} color={MEDAL_COLORS[i]} />
            <Text style={styles.leaderName}>{row.user.name}</Text>
            <Text style={styles.leaderPts}>{row.points} pts</Text>
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 32 },
  hello: { color: colors.text, fontSize: 26, fontWeight: '900' },
  sub: { color: colors.muted, fontSize: 13, marginTop: 2, marginBottom: 16 },
  hero: { backgroundColor: colors.card, borderRadius: radius, padding: 18, borderLeftWidth: 5, gap: 6 },
  heroLabel: { fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  heroTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  heroCircuit: { height: 130, marginTop: 6 },
  starRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  heroTitle: { color: colors.text, fontSize: 26, fontWeight: '900' },
  heroMeta: { color: colors.muted, fontSize: 13 },
  countdown: { color: colors.yellow, fontSize: 15, fontWeight: '700', marginBottom: 10, marginTop: 4 },
  stats: { flexDirection: 'row', gap: 8, marginTop: 16 },
  stat: { flex: 1, backgroundColor: colors.card, borderRadius: radius, paddingVertical: 14, alignItems: 'center' },
  statValue: { color: colors.text, fontSize: 22, fontWeight: '900' },
  statLabel: { color: colors.muted, fontSize: 12, marginTop: 2 },
  section: { color: colors.text, fontSize: 16, fontWeight: '800', marginTop: 22, marginBottom: 10 },
  leader: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: radius, padding: 12, marginBottom: 8, gap: 10 },
  leaderName: { flex: 1, color: colors.text, fontSize: 15, fontWeight: '600' },
  leaderPts: { color: colors.yellow, fontWeight: '800' },
});
