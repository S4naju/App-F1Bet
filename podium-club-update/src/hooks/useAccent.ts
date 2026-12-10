import { colors } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { getTeam } from '@/data/f1';
import { readableOn } from '@/utils/color';

/** Cor de destaque do app = cor da escuderia favorita do usuário (vermelho F1 por padrão). */
export function useAccent() {
  const { user } = useAuth();
  const team = user?.favoriteTeamId ? getTeam(user.favoriteTeamId) : undefined;
  const accent = team?.color ?? colors.red;
  return { accent, onAccent: readableOn(accent), team };
}
