import { Confidence, OfficialResult, Palpite } from '@/types';

export const SCORING = {
  pole: 5,
  podiumExact: 5,
  podiumWrongPlace: 2,
  fastestLap: 3,
  driverOfDay: 3,
  sprintPole: 3,
  sprintPodiumExact: 3,
  sprintPodiumWrongPlace: 1,
  multiplier: { 1: 1, 2: 1.5, 3: 2 } as Record<Confidence, number>,
  highConfidencePenalty: 3,
  highConfidenceThreshold: 5,
  /** Confiança Alta (×2) é a "Ficha Dourada": limitada por temporada. */
  maxGoldenChips: 3,
};

export const CONFIDENCE_LABEL: Record<Confidence, string> = {
  1: 'Baixa',
  2: 'Média',
  3: 'Alta',
};

export type ScoreLine = { label: string; points: number };

export type ScoreResult = {
  lines: ScoreLine[];
  base: number;
  multiplier: number;
  penalty: number;
  total: number;
};

export function scorePalpite(p: Palpite, r: OfficialResult): ScoreResult {
  const lines: ScoreLine[] = [];

  lines.push({
    label: 'Pole position',
    points: p.pole === r.pole ? SCORING.pole : 0,
  });

  p.podium.forEach((pick, i) => {
    let points = 0;
    if (pick === r.podium[i]) points = SCORING.podiumExact;
    else if (r.podium.includes(pick)) points = SCORING.podiumWrongPlace;
    lines.push({ label: `Pódio – ${i + 1}º lugar`, points });
  });

  lines.push({
    label: 'Volta mais rápida',
    points: p.fastestLap === r.fastestLap ? SCORING.fastestLap : 0,
  });
  lines.push({
    label: 'Piloto do Dia',
    points: p.driverOfDay === r.driverOfDay ? SCORING.driverOfDay : 0,
  });

  if (r.sprintPole) {
    lines.push({
      label: 'Pole da Sprint',
      points: p.sprintPole === r.sprintPole ? SCORING.sprintPole : 0,
    });
  }

  if (r.sprintPodium) {
    const picks = p.sprintPodium;
    for (let i = 0; i < 3; i++) {
      const pick = picks?.[i];
      let points = 0;
      if (pick && pick === r.sprintPodium[i]) points = SCORING.sprintPodiumExact;
      else if (pick && r.sprintPodium.includes(pick)) points = SCORING.sprintPodiumWrongPlace;
      lines.push({ label: `Sprint – ${i + 1}º lugar`, points });
    }
  }

  const base = lines.reduce((sum, l) => sum + l.points, 0);
  const multiplier = SCORING.multiplier[p.confidence];
  const penalty =
    p.confidence === 3 && base < SCORING.highConfidenceThreshold ? SCORING.highConfidencePenalty : 0;
  const total = Math.round(base * multiplier) - penalty;

  return { lines, base, multiplier, penalty, total };
}
