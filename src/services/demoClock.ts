import { parseDate } from '@/data/f1';
import { GrandPrix } from '@/types';
import { getJSON, KEYS, setJSON } from './storage';


// modo demonstração: o calendário 2027, ent p apresentar o app "ao vivo" ele passa a usar uma data simulada no lugar da data do aparelho
// a data fica salva no asyncatorage e sobrevive ao fechar/reabrir o app
export async function loadDemoDate(): Promise<Date | null> {
  const iso = await getJSON<string | null>(KEYS.demoDate, null);
  return iso ? new Date(iso) : null;
}

export async function saveDemoDate(date: Date | null): Promise<void> {
  await setJSON(KEYS.demoDate, date ? date.toISOString() : null);
}

function shiftDays(iso: string, days: number): Date {
  const date = parseDate(iso);
  date.setDate(date.getDate() + days);
  date.setHours(12);
  return date;
}

// vespera do fim de semana (quinta, 12h): GP ainda aberto para palpites
export function eveOf(gp: GrandPrix): Date {
  return shiftDays(gp.start, -1);
}

// dia seguinte a corrida (segunda, 12h): fim de semana encerrado
export function dayAfter(gp: GrandPrix): Date {
  return shiftDays(gp.end, 1);
}
