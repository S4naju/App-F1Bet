import { useAuth } from '@/contexts/AuthContext';
import { usePalpites } from '@/contexts/PalpitesContext';
import { SCORING } from '@/services/scoring';

// ficha dourada (×2): só 3 por temporada. menos de 5 pontos com ela = −3 pontos
export function useGoldenChips(excludePalpiteId?: string) {
  const { user } = useAuth();
  const { palpites } = usePalpites();
  const used = palpites.filter(
    (p) => p.userId === user?.id && p.confidence === 3 && p.id !== excludePalpiteId,
  ).length;
  const max = SCORING.maxGoldenChips;
  return { used, max, left: Math.max(0, max - used) };
}
