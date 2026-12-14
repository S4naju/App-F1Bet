import { OfficialResult, Palpite, User } from '@/types';
import { hashPassword } from './authService';
import { getJSON, KEYS, removeKeys, setJSON } from './storage';

export const DEMO_EMAIL = 'aluno@f1.com';
export const DEMO_PASSWORD = '123456';

const DEMO_TEAMS: Record<string, string> = {
  u_demo: 'ferrari',
  u_ana: 'mclaren',
  u_bruno: 'redbull',
  u_carla: 'mercedes',
};

type SeedPalpite = Omit<Palpite, 'id' | 'createdAt' | 'updatedAt'>;

const SEED_PREFIX = 'seed_';

/** Palpites de exemplo dos amigos (etapas 1 e 2). A etapa 1 tem Sprint. */
function buildSeedPalpites(): Palpite[] {
  const base: SeedPalpite[] = [
    {
      userId: 'u_ana', round: 1, confidence: 2,
      pole: 'nor', podium: ['nor', 'pia', 'ver'], fastestLap: 'ver', driverOfDay: 'nor',
      sprintPole: 'pia', sprintPodium: ['pia', 'nor', 'ver'],
    },
    {
      userId: 'u_bruno', round: 1, confidence: 3,
      pole: 'ver', podium: ['ver', 'nor', 'lec'], fastestLap: 'lec', driverOfDay: 'ver',
      sprintPole: 'ver', sprintPodium: ['ver', 'nor', 'lec'],
    },
    {
      userId: 'u_carla', round: 1, confidence: 1,
      pole: 'lec', podium: ['lec', 'ham', 'rus'], fastestLap: 'rus', driverOfDay: 'ham',
      sprintPole: 'lec', sprintPodium: ['lec', 'ham', 'rus'],
    },
    {
      userId: 'u_ana', round: 2, confidence: 1,
      pole: 'pia', podium: ['pia', 'nor', 'ant'], fastestLap: 'nor', driverOfDay: 'ant',
    },
    {
      userId: 'u_bruno', round: 2, confidence: 2,
      pole: 'rus', podium: ['rus', 'ant', 'ver'], fastestLap: 'ant', driverOfDay: 'bor',
    },
  ];

  const now = new Date().toISOString();
  return base.map((p, i) => ({ ...p, id: `${SEED_PREFIX}${i}`, createdAt: now, updatedAt: now }));
}

/** Cria usuários de demonstração (amigos do bolão) na primeira execução. */
export async function ensureSeed(): Promise<void> {
  const seeded = await getJSON<boolean>(KEYS.seeded, false);
  if (seeded) {
    // Migração 1: contas criadas antes da "escuderia favorita" ganham um valor padrão.
    const current = await getJSON<User[]>(KEYS.users, []);
    if (current.some((u) => !u.favoriteTeamId)) {
      await setJSON(
        KEYS.users,
        current.map((u) => (u.favoriteTeamId ? u : { ...u, favoriteTeamId: DEMO_TEAMS[u.id] ?? 'ferrari' })),
      );
    }
    // Migração 2: palpites de exemplo antigos da Sprint (sem pole/pódio da Sprint) são recriados.
    // Palpites feitos pelo usuário não são tocados.
    const all = await getJSON<Palpite[]>(KEYS.palpites, []);
    const outdated = all.some((p) => p.id.startsWith(SEED_PREFIX) && p.round === 1 && !p.sprintPodium);
    if (outdated) {
      await setJSON(KEYS.palpites, [...all.filter((p) => !p.id.startsWith(SEED_PREFIX)), ...buildSeedPalpites()]);
    }
    return;
  }

  const hash = await hashPassword(DEMO_PASSWORD);
  const users: User[] = [
    { id: 'u_demo', name: 'Aluno Demo', email: DEMO_EMAIL, passwordHash: hash, favoriteTeamId: 'ferrari' },
    { id: 'u_ana', name: 'Ana', email: 'ana@f1.com', passwordHash: hash, favoriteTeamId: 'mclaren' },
    { id: 'u_bruno', name: 'Bruno', email: 'bruno@f1.com', passwordHash: hash, favoriteTeamId: 'redbull' },
    { id: 'u_carla', name: 'Carla', email: 'carla@f1.com', passwordHash: hash, favoriteTeamId: 'mercedes' },
  ];

  await setJSON(KEYS.users, users);
  await setJSON(KEYS.palpites, buildSeedPalpites());
  await setJSON<Record<number, OfficialResult>>(KEYS.results, {});
  await setJSON(KEYS.seeded, true);
}

/** Apaga tudo e recria os dados de demonstração. */
export async function resetDemo(): Promise<void> {
  await removeKeys([KEYS.users, KEYS.session, KEYS.palpites, KEYS.results, KEYS.seeded]);
  await ensureSeed();
}
