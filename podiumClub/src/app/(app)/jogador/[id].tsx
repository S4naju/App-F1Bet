import { useLocalSearchParams, useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { EmptyState } from '@/components/Feedback';
import { Flag } from '@/components/Flag';
import { PalpiteSummary } from '@/components/PalpiteSummary';
import { Screen } from '@/components/Screen';
import { colors, radius } from '@/constants/theme';
import { usePalpites } from '@/contexts/PalpitesContext';
import { getGp, getTeam } from '@/data/f1';
import { useRanking } from '@/hooks/useRanking';

/** Perfil de um participante do bolão com todos os palpites dele (aberto pelo Ranking). */
export default function PlayerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { palpites, results } = usePalpites();
  const ranking = useRanking();

  const position = ranking.findIndex((r) => r.user.id === id);
  const row = ranking[position];
  if (!row) {
    return (
      <Screen edges={['bottom']}>
        <EmptyState icon="person-off" title="Participante não encontrado" text="Volte ao ranking e escolha outro." />
      </Screen>
    );
  }

  const team = getTeam(row.user.favoriteTeamId ?? '');
  const color = team?.color ?? colors.red;
  const mine = palpites.filter((p) => p.userId === row.user.id).sort((a, b) => a.round - b.round);

  return (
    <Screen edges={['bottom']}>
      <FlatList
        data={mine}
        keyExtractor={(p) => p.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={[styles.profile, { borderTopColor: color }]}>
            <Avatar name={row.user.name} uri={row.user.avatarUri} size={64} color={color} />
            <Text style={styles.name}>{row.user.name}</Text>
            <Text style={styles.meta}>
              {position + 1}º no ranking · {row.points} pts{team ? ` · ${team.name}` : ''}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <EmptyState icon="assignment" title="Nenhum palpite" text="Este participante ainda não palpitou." />
        }
        renderItem={({ item }) => {
          const gp = getGp(item.round);
          return (
            <Pressable
              style={styles.card}
              onPress={() => router.push({ pathname: '/gp/[round]', params: { round: String(item.round) } })}
            >
              {gp ? (
                <View style={styles.gpTitle}>
                  <Flag code={gp.code} emoji={gp.flag} width={28} />
                  <Text style={styles.gpName}>GP {gp.name}</Text>
                </View>
              ) : null}
              <PalpiteSummary palpite={item} result={results[item.round]} />
            </Pressable>
          );
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 32, gap: 10 },
  profile: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius,
    borderTopWidth: 4,
    padding: 16,
    marginBottom: 6,
  },
  name: { color: colors.text, fontSize: 20, fontWeight: '800', marginTop: 8 },
  meta: { color: colors.muted, fontSize: 13, marginTop: 2 },
  card: { backgroundColor: colors.card, borderRadius: radius, padding: 12, gap: 8 },
  gpTitle: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  gpName: { color: colors.text, fontSize: 16, fontWeight: '800' },
});
