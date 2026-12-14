import { useMemo } from 'react';

import { usePalpites } from '@/contexts/PalpitesContext';
import { scorePalpite } from '@/services/scoring';
import { SessionUser } from '@/types';

export type RankingRow = {
  user: SessionUser;
  points: number;
  scored: number; // palpites já apurados
  total: number; // palpites feitos
};

/** Soma os pontos de cada participante nos GPs que já têm resultado oficial. */
export function useRanking(): RankingRow[] {
  const { users, palpites, results } = usePalpites();

  return useMemo(() => {
    const rows = users.map((user) => {
      const mine = palpites.filter((p) => p.userId === user.id);
      let points = 0;
      let scored = 0;
      for (const p of mine) {
        const result = results[p.round];
        if (result) {
          points += scorePalpite(p, result).total;
          scored += 1;
        }
      }
      return { user, points, scored, total: mine.length };
    });
    return rows.sort(
      (a, b) => b.points - a.points || b.scored - a.scored || a.user.name.localeCompare(b.user.name),
    );
  }, [users, palpites, results]);
}
