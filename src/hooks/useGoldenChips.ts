import { useAuth } from '@/contexts/AuthContext';
import { usePalpites } from '@/contexts/PalpitesContext';
import { SCORING } from '@/services/scoring';

/**
 * Ficha Dourada = palpite com confiança Alta (×2).
 * Cada participante só pode usar poucas por temporada.
 * `excludePalpiteId` ignora o palpite que está sendo editado.
 */
export function useGoldenChips(excludePalpiteId?: string) {
  const { user } = useAuth();
  const { palpites } = usePalpites();
  const used = palpites.filter(
    (p) => p.userId === user?.id && p.confidence === 3 && p.id !== excludePalpiteId,
  ).length;
  const max = SCORING.maxGoldenChips;
  return { used, max, left: Math.max(0, max - used) };
}
