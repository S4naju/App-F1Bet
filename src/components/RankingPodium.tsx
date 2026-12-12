import { StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { Icon } from '@/components/Icon';
import { colors, MEDAL_COLORS } from '@/constants/theme';
import { getTeam } from '@/data/f1';
import { RankingRow } from '@/hooks/useRanking';

const HEIGHTS = [96, 70, 54];

/** Pódio dos 3 primeiros do bolão (2º – 1º – 3º), como na cerimônia da F1. */
export function RankingPodium({ rows, myId }: { rows: RankingRow[]; myId?: string }) {
  if (rows.length < 3) return null;
  const order = [1, 0, 2];

  return (
    <View style={styles.wrapper}>
      {order.map((i) => {
        const row = rows[i];
        const team = row.user.favoriteTeamId ? getTeam(row.user.favoriteTeamId) : undefined;
        const isMe = row.user.id === myId;
        return (
          <View key={row.user.id} style={styles.column}>
            {i === 0 ? <Icon name="emoji-events" size={26} color={MEDAL_COLORS[0]} /> : null}
            <View style={[styles.avatarRing, { borderColor: MEDAL_COLORS[i] }]}>
              <Avatar name={row.user.name} uri={row.user.avatarUri} size={i === 0 ? 58 : 46} color={team?.color} />
            </View>
            <Text style={[styles.name, isMe && { color: colors.yellow }]} numberOfLines={1}>
              {row.user.name.split(' ')[0]}
            </Text>
            <Text style={styles.points}>{row.points} pts</Text>
            <View style={[styles.step, { height: HEIGHTS[i], borderTopColor: MEDAL_COLORS[i] }]}>
              <Text style={[styles.position, { color: MEDAL_COLORS[i] }]}>{i + 1}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, marginBottom: 16 },
  column: { flex: 1, alignItems: 'center' },
  avatarRing: { borderWidth: 2, borderRadius: 99, padding: 2 },
  name: { color: colors.text, fontSize: 13, fontWeight: '800', marginTop: 6 },
  points: { color: colors.muted, fontSize: 12, fontWeight: '700', marginBottom: 6 },
  step: {
    alignSelf: 'stretch',
    backgroundColor: colors.card,
    borderTopWidth: 4,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  position: { fontSize: 30, fontWeight: '900', fontStyle: 'italic' },
});
