import { Tabs } from 'expo-router';

import { Icon, IconName } from '@/components/Icon';
import { colors } from '@/constants/theme';
import { useAccent } from '@/hooks/useAccent';

const screens: { name: string; title: string; icon: IconName }[] = [
  { name: 'index', title: 'Início', icon: 'home' },
  { name: 'calendario', title: 'Calendário', icon: 'event' },
  { name: 'palpites', title: 'Palpites', icon: 'assignment-turned-in' },
  { name: 'ranking', title: 'Ranking', icon: 'emoji-events' },
  { name: 'perfil', title: 'Perfil', icon: 'person' },
];

export default function TabsLayout() {
  const { accent } = useAccent();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.border, borderTopWidth: 1 },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
        tabBarHideOnKeyboard: true,
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      {screens.map((s) => (
        <Tabs.Screen
          key={s.name}
          name={s.name}
          options={{
            title: s.title,
            tabBarIcon: ({ color, size }) => <Icon name={s.icon} size={size} color={String(color)} />,
          }}
        />
      ))}
    </Tabs>
  );
}
