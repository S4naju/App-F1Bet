import { StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { Icon } from '@/components/Icon';
import { PodiumView } from '@/components/PodiumView';
import { colors, radius } from '@/constants/theme';
import { usePalpites } from '@/contexts/PalpitesContext';
import { getDriver, getTeam } from '@/data/f1';
import { CONFIDENCE_LABEL, scorePalpite } from '@/services/scoring';
import { GrandPrix } from '@/types';

const code = (id?: string) => (id ? getDriver(id)?.code ?? '---' : '---');

type Props = { gp: GrandPrix; currentUserId: string; revealed: boolean };

/**
 * Palpites dos outros participantes para um GP. Só são revelados quando os
 * palpites fecham (fim de semana começou ou resultado lançado), para ninguém copiar.
 */
export function OthersPalpites({ gp, currentUserId, revealed }: Props) {
  const { palpites, users, results } = usePalpites();
  const result = results[gp.round];
  const others = palpites.filter((p) => p.round === gp.round && p.userId !== currentUserId);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.section}>Palpites do bolão ({others.length})</Text>

      {!revealed ? (
        <View style={styles.hidden}>
          <Icon name="visibility-off" size={18} color={colors.muted} />
          <Text style={[styles.muted, { flex: 1 }]}>
            Os palpites dos amigos aparecem quando o fim de semana começar, para ninguém copiar.
          </Text>
        </View>
      ) : others.length === 0 ? (
        <Text style={styles.muted}>Ninguém mais palpitou neste GP.</Text>
      ) : (
        others.map((p) => {
          const author = users.find((u) => u.id === p.userId);
          const color = getTeam(author?.favoriteTeamId ?? '')?.color ?? colors.red;
          const score = result ? scorePalpite(p, result) : undefined;
          const golden = p.confidence === 3;
          return (
            <View key={p.id} style={[styles.card, { borderLeftColor: color }]}>
              <View style={styles.header}>
                <Avatar name={author?.name ?? '?'} uri={author?.avatarUri} size={32} color={color} />
                <Text style={styles.name}>{author?.name ?? 'Participante'}</Text>
                {score ? (
                  <Text style={[styles.points, { color: score.total >= 0 ? colors.green : colors.danger }]}>
                    {score.total} pts
                  </Text>
                ) : null}
              </View>
              <Text style={[styles.muted, golden && { color: colors.yellow }]}>
                {golden ? 'Ficha Dourada (×2)' : `Confiança ${CONFIDENCE_LABEL[p.confidence]}`}
              </Text>
              {p.sprintPodium ? (
                <PodiumView podium={p.sprintPodium} title={`Sprint · pole ${code(p.sprintPole)}`} />
              ) : null}
              <PodiumView
                podium={p.podium}
                title={p.sprintPodium ? `Corrida · pole ${code(p.pole)}` : `Pole ${code(p.pole)}`}
              />
              <Text style={styles.muted}>
                Volta rápida: {code(p.fastestLap)} · Piloto do Dia: {code(p.driverOfDay)}
              </Text>
            </View>
          );
        })
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginTop: 20, gap: 10 },
  section: { color: colors.text, fontSize: 16, fontWeight: '800' },
  hidden: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.card,
    borderRadius: radius,
    padding: 12,
  },
  card: { backgroundColor: colors.card, borderRadius: radius, padding: 12, borderLeftWidth: 4, gap: 4 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  name: { flex: 1, color: colors.text, fontSize: 15, fontWeight: '700' },
  points: { fontWeight: '900', fontSize: 15 },
  muted: { color: colors.muted, fontSize: 12, lineHeight: 17 },
});
