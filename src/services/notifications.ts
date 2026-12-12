import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { GrandPrix } from '@/types';

export function configureNotifications() {
  if (Platform.OS === 'web') return;
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: false,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

async function ensurePermission(): Promise<void> {
  if (Platform.OS === 'web') {
    throw new Error('Notificações só funcionam no aparelho (Android/iOS).');
  }
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Alertas de palpite',
      importance: Notifications.AndroidImportance.MAX,
    });
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return;
  const asked = await Notifications.requestPermissionsAsync();
  if (!asked.granted) {
    throw new Error('Permissão de notificações negada. Ative nas configurações do aparelho.');
  }
}

/** Lembrete na véspera do fim de semana, às 18h. */
export function reminderDate(gp: GrandPrix): Date {
  const d = new Date(`${gp.start}T18:00:00`);
  d.setDate(d.getDate() - 1);
  return d;
}

const idFor = (round: number) => `gp-${round}`;

export async function isReminderScheduled(round: number): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  const all = await Notifications.getAllScheduledNotificationsAsync();
  return all.some((n) => n.identifier === idFor(round));
}

export async function scheduleReminder(gp: GrandPrix): Promise<void> {
  await ensurePermission();
  const when = reminderDate(gp);
  if (when.getTime() <= Date.now()) {
    throw new Error('A data do lembrete deste GP já passou.');
  }
  await Notifications.scheduleNotificationAsync({
    identifier: idFor(gp.round),
    content: {
      title: `🏁 Box, Box! GP ${gp.name} começa amanhã`,
      body: 'Ainda dá tempo de fazer (ou revisar) seu palpite e usar sua Ficha Dourada.',
    },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: when },
  });
}

export async function cancelReminder(round: number): Promise<void> {
  if (Platform.OS === 'web') return;
  await Notifications.cancelScheduledNotificationAsync(idFor(round));
}

/** Dispara em 5 segundos: útil para demonstrar o recurso nativo na apresentação. */
export async function sendTestReminder(gp: GrandPrix): Promise<void> {
  await ensurePermission();
  await Notifications.scheduleNotificationAsync({
    content: {
      title: `🏁 Box, Box! Palpites para o GP ${gp.name}`,
      body: 'O fim de semana começa em breve! Confira seu pódio e use sua Ficha Dourada.',
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 5,
    },
  });
}
