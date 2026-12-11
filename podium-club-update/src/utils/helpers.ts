import * as Haptics from 'expo-haptics';

export const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

// Haptics não existe na web: qualquer falha é ignorada para não quebrar o fluxo.
export function tap() {
  Haptics.selectionAsync().catch(() => {});
}
export function success() {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
}
export function impact() {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
}
/** Minúsculas e sem acento: "Pérez" casa com "perez" na busca. */
export function normalizeText(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}
export function warning() {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {});
}
