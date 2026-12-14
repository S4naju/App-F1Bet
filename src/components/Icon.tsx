import { MaterialIcons } from '@expo/vector-icons';
import { ComponentProps } from 'react';

import { colors } from '@/constants/theme';

/* icons do google */
export type IconName = ComponentProps<typeof MaterialIcons>['name'];

type Props = { name: IconName; size?: number; color?: string };

export function Icon({ name, size = 20, color = colors.text }: Props) {
  return <MaterialIcons name={name} size={size} color={color} />;
}
