import { MaterialIcons } from '@expo/vector-icons';
import { ComponentProps } from 'react';

import { colors } from '@/constants/theme';

/**
 * Ícones do Google (Material Icons), via @expo/vector-icons.
 * Catálogo para escolher nomes: https://fonts.google.com/icons
 * (nome com "_" vira "-", ex.: "emoji_events" -> "emoji-events").
 */
export type IconName = ComponentProps<typeof MaterialIcons>['name'];

type Props = { name: IconName; size?: number; color?: string };

export function Icon({ name, size = 20, color = colors.text }: Props) {
  return <MaterialIcons name={name} size={size} color={color} />;
}
