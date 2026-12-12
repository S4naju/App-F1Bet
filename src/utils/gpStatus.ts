import { colors } from '@/constants/theme';
import { isLocked } from '@/data/f1';
import { GrandPrix } from '@/types';

export function gpStatus(gp: GrandPrix, hasPalpite: boolean, hasResult: boolean) {
  if (hasResult) return { label: 'APURADO', color: colors.green };
  if (hasPalpite) return { label: 'PALPITADO', color: colors.yellow };
  if (isLocked(gp)) return { label: 'ENCERRADO', color: colors.muted };
  return undefined;
}
