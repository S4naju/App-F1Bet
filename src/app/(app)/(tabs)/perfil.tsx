import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { ScreenTitle } from '@/components/ScreenTitle';
import { TeamPicker } from '@/components/TeamPicker';
import { colors, radius } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { usePalpites } from '@/contexts/PalpitesContext';
import { useAccent } from '@/hooks/useAccent';
import { useGoldenChips } from '@/hooks/useGoldenChips';
import { useRanking } from '@/hooks/useRanking';
import { success, warning } from '@/utils/helpers';
import { Icon } from '@/components/Icon';

export default function ProfileScreen() {
  const { user, signOut, setAvatar, setFavoriteTeam, resetDemoData } = useAuth();
  const { accent, team } = useAccent();
  const { palpites } = usePalpites();
  const ranking = useRanking();
  const golden = useGoldenChips();
  const [busy, setBusy] = useState(false);

  async function pick(source: 'camera' | 'library') {
    try {
      setBusy(true);
      const permission =
        source === 'camera'
          ? await ImagePicker.requestCameraPermissionsAsync()
          : await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        warning();
        Alert.alert('Permissão negada', 'Libere o acesso nas configurações do aparelho.');
        return;
      }
      const options: ImagePicker.ImagePickerOptions = {
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.5,
      };
      const result =
        source === 'camera'
          ? await ImagePicker.launchCameraAsync(options)
          : await ImagePicker.launchImageLibraryAsync(options);
      if (!result.canceled) {
        await setAvatar(result.assets[0].uri);
        success();
      }
    } catch (e) {
      warning();
      Alert.alert('Erro', e instanceof Error ? e.message : 'Não foi possível atualizar a foto.');
    } finally {
      setBusy(false);
    }
  }

  function changePhoto() {
    Alert.alert('Foto de perfil', 'De onde você quer pegar a foto?', [
      { text: 'Câmera', onPress: () => pick('camera') },
      { text: 'Galeria', onPress: () => pick('library') },
      ...(user?.avatarUri
        ? [{ text: 'Remover foto', style: 'destructive' as const, onPress: () => setAvatar(undefined) }]
        : []),
      { text: 'Cancelar', style: 'cancel' as const },
    ]);
  }

  function confirmSignOut() {
    Alert.alert('Sair da conta', 'Deseja mesmo encerrar a sessão neste aparelho?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: async () => {
          try {
            await signOut();
          } catch (e) {
            warning();
            Alert.alert('Erro', e instanceof Error ? e.message : 'Não foi possível sair.');
          }
        },
      },
    ]);
  }

  function confirmReset() {
    Alert.alert(
      'Restaurar dados de demonstração',
      'Apaga todos os palpites, resultados e contas e recria os dados de exemplo. Você será deslogado.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Restaurar', style: 'destructive', onPress: () => resetDemoData() },
      ],
    );
  }

  if (!user) return null;

  const myRow = ranking.find((r) => r.user.id === user.id);
  const myCount = palpites.filter((p) => p.userId === user.id).length;

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenTitle kicker="Sua conta" icon="person" title="Perfil" />

        <View style={[styles.profile, { borderTopColor: accent }]}>
          <Pressable onPress={changePhoto} disabled={busy}>
            <Avatar name={user.name} uri={user.avatarUri} size={96} color={accent} />
            <View style={styles.badge}>
              <Icon name="photo-camera" size={18} color={colors.text} />
            </View>
          </Pressable>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.email}>
            {user.email}
            {team ? ` · Escuderia ${team.name}` : ''}
          </Text>

          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{myRow?.points ?? 0}</Text>
              <Text style={styles.statLabel}>Pontos</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{myCount}</Text>
              <Text style={styles.statLabel}>Palpites</Text>
            </View>
            <View style={styles.statBox}>
              <View style={styles.starRow}>
                <Icon name="star" size={20} color={colors.yellow} />
                <Text style={styles.statValue}>{golden.left}</Text>
              </View>
              <Text style={styles.statLabel}>Fichas restantes</Text>
            </View>
          </View>
        </View>

        <TeamPicker value={user.favoriteTeamId ?? 'ferrari'} onChange={setFavoriteTeam} />

        <View style={styles.actions}>
          <Button title="Alterar foto" icon="photo-camera" variant="secondary" onPress={changePhoto} loading={busy} />
          <Button title="Restaurar dados de demonstração" icon="restore" variant="ghost" onPress={confirmReset} />
          <Button title="Sair da conta" icon="logout" variant="danger" onPress={confirmSignOut} />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 32 },
  profile: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius,
    borderTopWidth: 4,
    padding: 20,
    marginBottom: 20,
  },
  badge: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    backgroundColor: colors.card,
    borderRadius: 16,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  starRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  name: { color: colors.text, fontSize: 22, fontWeight: '800', marginTop: 12 },
  email: { color: colors.muted, fontSize: 13, marginTop: 2, marginBottom: 16, textAlign: 'center' },
  statsGrid: { flexDirection: 'row', gap: 10, alignSelf: 'stretch' },
  statBox: { flex: 1, backgroundColor: colors.bg, padding: 12, borderRadius: 12, alignItems: 'center' },
  statValue: { color: colors.text, fontSize: 22, fontWeight: '900' },
  statLabel: { color: colors.muted, fontSize: 11, marginTop: 4, textAlign: 'center' },
  actions: { gap: 12, marginTop: 6 },
});
