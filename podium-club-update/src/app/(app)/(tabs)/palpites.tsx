import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Alert, RefreshControl, SectionList, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { EmptyState, ErrorBanner, Loading } from '@/components/Feedback';
import { PodiumView } from '@/components/PodiumView';
import { Screen } from '@/components/Screen';
import { ScreenTitle } from '@/components/ScreenTitle';
import { colors, radius } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { usePalpites } from '@/contexts/PalpitesContext';
import { getDriver, getGp, isLocked } from '@/data/f1';
import { useAccent } from '@/hooks/useAccent';
import { CONFIDENCE_LABEL, scorePalpite } from '@/services/scoring';
import { Palpite } from '@/types';
import { impact, success, warning } from '@/utils/helpers';
import { Flag } from '@/components/Flag';
import { Icon } from '@/components/Icon';

const code = (id: string) => getDriver(id)?.code ?? '---';

export default function MyPalpitesScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { accent } = useAccent();
  const { palpites, results, loading, error, reload, removePalpite } = usePalpites();
  const [refreshing, setRefreshing] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const sections = useMemo(() => {
    const mine = palpites.filter((p) => p.userId === user?.id).sort((a, b) => a.round - b.round);
    const pending = mine.filter((p) => !results[p.round]);
    const done = mine.filter((p) => results[p.round]);
    return [
      { title: 'Aguardando resultado', data: pending },
      { title: 'Apurados', data: done },
    ].filter((s) => s.data.length > 0);
  }, [palpites, results, user]);

  function openGp(round: number) {
    router.push({ pathname: '/gp/[round]', params: { round: String(round) } });
  }

  function confirmDelete(p: Palpite) {
    const gp = getGp(p.round);
    Alert.alert('Excluir palpite', `Excluir seu palpite do GP ${gp?.name}?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            setBusyId(p.id);
            await removePalpite(p.id);
            impact();
          } catch (e) {
            warning();
            Alert.alert('Erro', e instanceof Error ? e.message : 'Não foi possível excluir.');
          } finally {
            setBusyId(null);
          }
        },
      },
    ]);
  }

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
      <SectionList
        sections={sections}
        keyExtractor={(p) => p.id}
        contentContainerStyle={styles.content}
        stickySectionHeadersEnabled={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={accent} />}
        ListHeaderComponent={
          <View style={{ marginBottom: 8 }}>
            <ScreenTitle
              kicker="Seus palpites"
              icon="assignment-turned-in"
              title="Meus palpites"
              subtitle="Edite ou exclua enquanto o GP estiver aberto."
            />
            {error ? <ErrorBanner message={error} onRetry={reload} /> : null}
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            icon="assignment"
            title="Nenhum palpite ainda"
            text="Escolha um GP no calendário e faça seu primeiro palpite."
            actionTitle="Ver calendário"
            onAction={() => router.push('/calendario')}
          />
        }
        renderSectionHeader={({ section }) => <Text style={styles.section}>{section.title}</Text>}
        renderItem={({ item }) => {
          const gp = getGp(item.round);
          const result = results[item.round];
          const score = result ? scorePalpite(item, result) : undefined;
          const locked = (gp ? isLocked(gp) : false) || !!result;
          const golden = item.confidence === 3;
          return (
            <View style={[styles.card, { borderLeftColor: score ? colors.green : golden ? colors.yellow : accent }]}>
              <View style={styles.cardHeader}>
                <View style={styles.gpTitle}>
                  {gp ? <Flag code={gp.code} emoji={gp.flag} width={28} /> : null}
                  <Text style={styles.gpName}>GP {gp?.name}</Text>
                </View>
                {score ? (
                  <Text style={[styles.points, { color: score.total >= 0 ? colors.green : colors.danger }]}>
                    {score.total} pts
                  </Text>
                ) : (
                  <View style={styles.tagRow}>
                    {golden ? <Icon name="star" size={14} color={colors.yellow} /> : null}
                    <Text style={[styles.confidence, golden && { color: colors.yellow }]}>
                      {golden ? 'Ficha Dourada' : `Confiança ${CONFIDENCE_LABEL[item.confidence]}`}
                    </Text>
                  </View>
                )}
              </View>

              {score && golden ? (
                <View style={styles.tagRow}>
                  <Icon name="star" size={13} color={colors.yellow} />
                  <Text style={styles.goldTag}>FICHA DOURADA (×2)</Text>
                </View>
              ) : null}

              {item.sprintPodium ? (
                <>
                  <PodiumView podium={item.sprintPodium} title={`Sprint · pole ${code(item.sprintPole ?? '')}`} />
                  <PodiumView podium={item.podium} title={`Corrida · pole ${code(item.pole)}`} />
                </>
              ) : (
                <PodiumView podium={item.podium} title={`Pole ${code(item.pole)}`} />
              )}

              <Text style={styles.line}>
                Volta rápida: {code(item.fastestLap)} · Piloto do Dia: {code(item.driverOfDay)}
              </Text>
              {result?.sprintPodium ? (
                <Text style={styles.official}>
                  Sprint oficial: 1º {code(result.sprintPodium[0])} · 2º {code(result.sprintPodium[1])} · 3º{' '}
                  {code(result.sprintPodium[2])} · Pole {code(result.sprintPole ?? '')}
                </Text>
              ) : null}
              {result ? (
                <Text style={styles.official}>
                  Corrida oficial: 1º {code(result.podium[0])} · 2º {code(result.podium[1])} · 3º{' '}
                  {code(result.podium[2])} · Pole {code(result.pole)}
                </Text>
              ) : null}
              <Text style={styles.updated}>Atualizado em {new Date(item.updatedAt).toLocaleDateString('pt-BR')}</Text>

              <View style={styles.actions}>
                <View style={{ flex: 1 }}>
                  <Button
                    title={locked ? 'Ver detalhes' : 'Editar'}
                    icon={locked ? 'visibility' : 'edit'}
                    variant="secondary"
                    onPress={() => openGp(item.round)}
                  />
                </View>
                {!locked ? (
                  <View style={{ flex: 1 }}>
                    <Button
                      title="Excluir"
                      icon="delete"
                      variant="danger"
                      loading={busyId === item.id}
                      onPress={() => confirmDelete(item)}
                    />
                  </View>
                ) : null}
              </View>
            </View>
          );
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 32, flexGrow: 1 },
  section: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 12,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius,
    padding: 14,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  gpTitle: { flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 1 },
  tagRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  gpName: { color: colors.text, fontSize: 16, fontWeight: '800' },
  confidence: { color: colors.muted, fontSize: 12, fontWeight: '700' },
  goldTag: { color: colors.yellow, fontSize: 11, fontWeight: '800' },
  points: { fontSize: 18, fontWeight: '900' },
  line: { color: colors.muted, fontSize: 12, marginTop: 2 },
  official: { color: colors.green, fontSize: 12, fontWeight: '700', marginTop: 4 },
  updated: { color: colors.muted, fontSize: 11, marginTop: 4, opacity: 0.7 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 12 },
});
