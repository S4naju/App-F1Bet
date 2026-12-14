import { StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { PalpiteSummary } from '@/components/PalpiteSummary';
import { colors, radius } from '@/constants/theme';
import { usePalpites } from '@/contexts/PalpitesContext';
import { getTeam } from '@/data/f1';
import { GrandPrix } from '@/types';

type Props = { gp: GrandPrix; currentUserId: string };

/** Palpites dos outros participantes do bolão para um GP. */
export function OthersPalpites({ gp, currentUserId }: Props) {
  const { palpites, users, results } = usePalpites();
  const others = palpites.filter((p) => p.round === gp.round && p.userId !== currentUserId);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.section}>Palpites do bolão ({others.length})</Text>
      {others.length === 0 ? <Text style={styles.empty}>Ninguém mais palpitou neste GP.</Text> : null}
      {others.map((p) => {
        const author = users.find((u) => u.id === p.userId);
        const color = getTeam(author?.favoriteTeamId ?? '')?.color ?? colors.red;
        return (
          <View key={p.id} style={[styles.card, { borderLeftColor: color }]}>
            <View style={styles.header}>
              <Avatar name={author?.name ?? '?'} uri={author?.avatarUri} size={32} color={color} />
              <Text style={styles.name}>{author?.name ?? 'Participante'}</Text>
            </View>
            <PalpiteSummary palpite={p} result={results[gp.round]} />
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginTop: 20, gap: 10 },
  section: { color: colors.text, fontSize: 16, fontWeight: '800' },
  empty: { color: colors.muted, fontSize: 12 },
  card: { backgroundColor: colors.card, borderRadius: radius, padding: 12, borderLeftWidth: 4, gap: 8 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  name: { flex: 1, color: colors.text, fontSize: 15, fontWeight: '700' },
});
