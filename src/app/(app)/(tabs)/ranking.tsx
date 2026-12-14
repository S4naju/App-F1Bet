import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { ErrorBanner, Loading } from '@/components/Feedback';
import { RulesCard } from '@/components/RulesCard';
import { Screen } from '@/components/Screen';
import { colors, radius } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { usePalpites } from '@/contexts/PalpitesContext';
import { getTeam } from '@/data/f1';
import { useAccent } from '@/hooks/useAccent';
import { useRanking } from '@/hooks/useRanking';
import { Icon } from '@/components/Icon';

const MEDAL_COLORS = ['#F5C518', '#C0C0C0', '#CD7F32'];

export default function RankingScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { accent } = useAccent();
  const { loading, error, reload } = usePalpites();
  const ranking = useRanking();
  const [refreshing, setRefreshing] = useState(false);

  async function onRefresh() {
    setRefreshing(true);
    await reload();
    setRefreshing(false);
  }

  if (loading) {
    return (
      <Screen>
        <Loading />
      </Screen>
    );
  }

  return (
    <Screen>
      <FlatList
        data={ranking}
        keyExtractor={(r) => r.user.id}
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={accent} />}
        ListHeaderComponent={
          <View>
            <Text style={styles.title}>Ranking do bolão</Text>
            <Text style={styles.sub}>
              Os pontos entram quando o resultado oficial do GP é lançado. Toque em um participante para ver os
              palpites dele.
            </Text>
            {error ? <ErrorBanner message={error} onRetry={reload} /> : null}
            <RulesCard />
          </View>
        }
        renderItem={({ item, index }) => {
          const isMe = item.user.id === user?.id;
          const team = item.user.favoriteTeamId ? getTeam(item.user.favoriteTeamId) : undefined;
          return (
            <Pressable
              style={[styles.row, isMe && { borderWidth: 2, borderColor: accent }]}
              onPress={() => router.push({ pathname: '/jogador/[id]', params: { id: item.user.id } })}
            >
              <View style={styles.pos}>
                {index < 3 ? (
                  <Icon name="emoji-events" size={28} color={MEDAL_COLORS[index]} />
                ) : (
                  <Text style={styles.posText}>{index + 1}º</Text>
                )}
              </View>
              <Avatar name={item.user.name} uri={item.user.avatarUri} size={38} color={team?.color} />
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>
                  {item.user.name}
                  {isMe ? ' (você)' : ''}
                </Text>
                {team ? (
                  <View style={styles.teamRow}>
                    <View style={[styles.dot, { backgroundColor: team.color }]} />
                    <Text style={styles.meta}>{team.name}</Text>
                  </View>
                ) : null}
                <Text style={styles.meta}>
                  {item.scored} apurado{item.scored === 1 ? '' : 's'} · {item.total} palpite
                  {item.total === 1 ? '' : 's'}
                </Text>
              </View>
              <Text style={[styles.points, isMe && { color: accent }]}>{item.points}</Text>
              <Icon name="chevron-right" size={22} color={colors.muted} />
            </Pressable>
          );
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 32 },
  title: { color: colors.text, fontSize: 26, fontWeight: '900' },
  sub: { color: colors.muted, fontSize: 13, marginTop: 2, marginBottom: 14 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: radius,
    padding: 12,
    marginBottom: 8,
  },
  pos: { width: 32, alignItems: 'center' },
  posText: { color: colors.muted, fontSize: 16, fontWeight: '800' },
  name: { color: colors.text, fontSize: 15, fontWeight: '700' },
  teamRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  meta: { color: colors.muted, fontSize: 12, marginTop: 1 },
  points: { color: colors.yellow, fontSize: 22, fontWeight: '900' },
});
