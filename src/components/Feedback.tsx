import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { BrandLogo } from '@/components/BrandLogo';
import { Button } from '@/components/Button';
import { Icon, IconName } from '@/components/Icon';
import { colors, radius } from '@/constants/theme';

/** Indicador de carregamento. Com `brand`, mostra o logo (tela de abertura). */
export function Loading({ message, brand }: { message?: string; brand?: boolean }) {
  return (
    <View style={styles.center}>
      {brand ? (
        <View style={{ marginBottom: 12 }}>
          <BrandLogo size={88} showName={false} />
        </View>
      ) : null}
      <ActivityIndicator size="large" color={colors.red} />
      {message ? <Text style={styles.muted}>{message}</Text> : null}
    </View>
  );
}

export function ErrorBanner({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <View style={styles.banner}>
      <View style={styles.bannerRow}>
        <Icon name="error-outline" size={20} color={colors.danger} />
        <Text style={styles.bannerText}>{message}</Text>
      </View>
      {onRetry ? <Button title="Tentar de novo" variant="ghost" icon="refresh" onPress={onRetry} /> : null}
    </View>
  );
}

export function EmptyState({
  icon,
  title,
  text,
  actionTitle,
  onAction,
}: {
  icon: IconName;
  title: string;
  text: string;
  actionTitle?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.empty}>
      <Icon name={icon} size={52} color={colors.muted} />
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.muted}>{text}</Text>
      {actionTitle && onAction ? (
        <View style={{ marginTop: 16, alignSelf: 'stretch' }}>
          <Button title={actionTitle} onPress={onAction} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg, gap: 12 },
  muted: { color: colors.muted, fontSize: 14, textAlign: 'center' },
  banner: {
    backgroundColor: 'rgba(255,77,79,0.12)',
    borderColor: colors.danger,
    borderWidth: 1,
    borderRadius: radius,
    padding: 12,
    marginBottom: 14,
    gap: 8,
  },
  bannerRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  bannerText: { color: colors.danger, fontSize: 14, flex: 1 },
  empty: { alignItems: 'center', padding: 24, marginTop: 24, gap: 6 },
  emptyTitle: { color: colors.text, fontSize: 18, fontWeight: '700', marginTop: 8 },
});
