import { OfficialResult, Palpite, PredictionFields, Confidence } from '@/types';
import { delay } from '@/utils/helpers';
import { getJSON, KEYS, setJSON } from './storage';

export type PalpiteInput = PredictionFields & { round: number; confidence: Confidence };

// ---------- CRUD de palpites ----------

/** READ */
export async function listPalpites(): Promise<Palpite[]> {
  return getJSON<Palpite[]>(KEYS.palpites, []);
}

/** CREATE (um palpite por usuário por GP) */
export async function createPalpite(userId: string, input: PalpiteInput): Promise<Palpite> {
  await delay(250);
  const all = await listPalpites();
  if (all.some((p) => p.userId === userId && p.round === input.round)) {
    throw new Error('Você já tem um palpite para este GP.');
  }
  const now = new Date().toISOString();
  const palpite: Palpite = { ...input, id: `p_${Date.now()}`, userId, createdAt: now, updatedAt: now };
  await setJSON(KEYS.palpites, [...all, palpite]);
  return palpite;
}

/** UPDATE */
export async function updatePalpite(id: string, input: PalpiteInput): Promise<Palpite> {
  await delay(250);
  const all = await listPalpites();
  const current = all.find((p) => p.id === id);
  if (!current) throw new Error('Palpite não encontrado.');
  const updated: Palpite = { ...current, ...input, updatedAt: new Date().toISOString() };
  await setJSON(
    KEYS.palpites,
    all.map((p) => (p.id === id ? updated : p)),
  );
  return updated;
}

/** DELETE */
export async function deletePalpite(id: string): Promise<void> {
  await delay(250);
  const all = await listPalpites();
  await setJSON(
    KEYS.palpites,
    all.filter((p) => p.id !== id),
  );
}

// ---------- Resultados oficiais (apuração) ----------

export async function listResults(): Promise<Record<number, OfficialResult>> {
  return getJSON<Record<number, OfficialResult>>(KEYS.results, {});
}

export async function saveResult(round: number, fields: PredictionFields): Promise<OfficialResult> {
  await delay(250);
  const all = await listResults();
  const result: OfficialResult = { ...fields, round, updatedAt: new Date().toISOString() };
  await setJSON(KEYS.results, { ...all, [round]: result });
  return result;
}

export async function deleteResult(round: number): Promise<void> {
  await delay(250);
  const all = await listResults();
  const { [round]: _removed, ...rest } = all;
  await setJSON(KEYS.results, rest);
}
