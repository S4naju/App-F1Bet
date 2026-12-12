import { DRIVERS } from '@/data/f1';
import { PredictionFields } from '@/types';

export type FormValues = {
  pole: string;
  p1: string;
  p2: string;
  p3: string;
  fastestLap: string;
  driverOfDay: string;
  sprintPole: string;
  sp1: string;
  sp2: string;
  sp3: string;
};

export type FormErrors = Partial<Record<keyof FormValues, string>>;

export const emptyValues: FormValues = {
  pole: '',
  p1: '',
  p2: '',
  p3: '',
  fastestLap: '',
  driverOfDay: '',
  sprintPole: '',
  sp1: '',
  sp2: '',
  sp3: '',
};

export function validatePrediction(v: FormValues, sprint: boolean): FormErrors {
  const errors: FormErrors = {};
  const required = 'Escolha um piloto.';
  if (!v.pole) errors.pole = required;
  if (!v.p1) errors.p1 = required;
  if (!v.p2) errors.p2 = required;
  if (!v.p3) errors.p3 = required;
  if (!v.fastestLap) errors.fastestLap = required;
  if (!v.driverOfDay) errors.driverOfDay = required;

  const dup = 'Piloto repetido no pódio.';
  if (v.p2 && v.p2 === v.p1) errors.p2 = dup;
  if (v.p3 && (v.p3 === v.p1 || v.p3 === v.p2)) errors.p3 = dup;

  if (sprint) {
    if (!v.sprintPole) errors.sprintPole = required;
    if (!v.sp1) errors.sp1 = required;
    if (!v.sp2) errors.sp2 = required;
    if (!v.sp3) errors.sp3 = required;
    if (v.sp2 && v.sp2 === v.sp1) errors.sp2 = dup;
    if (v.sp3 && (v.sp3 === v.sp1 || v.sp3 === v.sp2)) errors.sp3 = dup;
  }
  return errors;
}

export function toFields(v: FormValues, sprint: boolean): PredictionFields {
  return {
    pole: v.pole,
    podium: [v.p1, v.p2, v.p3],
    fastestLap: v.fastestLap,
    driverOfDay: v.driverOfDay,
    sprintPole: sprint ? v.sprintPole : undefined,
    sprintPodium: sprint ? [v.sp1, v.sp2, v.sp3] : undefined,
  };
}

export function fromFields(f: PredictionFields): FormValues {
  return {
    pole: f.pole,
    p1: f.podium[0],
    p2: f.podium[1],
    p3: f.podium[2],
    fastestLap: f.fastestLap,
    driverOfDay: f.driverOfDay,
    sprintPole: f.sprintPole ?? '',
    sp1: f.sprintPodium?.[0] ?? '',
    sp2: f.sprintPodium?.[1] ?? '',
    sp3: f.sprintPodium?.[2] ?? '',
  };
}

const shuffled = () => DRIVERS.map((d) => d.id).sort(() => Math.random() - 0.5);

/** Resultado aleatório para demonstração (pole costuma ser de quem vai ao pódio). */
export function randomValues(sprint: boolean): FormValues {
  const gp = shuffled();
  const sp = shuffled();
  const pick = () => gp[Math.floor(Math.random() * gp.length)];
  return {
    pole: Math.random() < 0.6 ? gp[0] : gp[3],
    p1: gp[0],
    p2: gp[1],
    p3: gp[2],
    fastestLap: pick(),
    driverOfDay: pick(),
    sprintPole: sprint ? (Math.random() < 0.6 ? sp[0] : sp[3]) : '',
    sp1: sprint ? sp[0] : '',
    sp2: sprint ? sp[1] : '',
    sp3: sprint ? sp[2] : '',
  };
}
