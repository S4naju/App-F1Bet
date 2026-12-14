import * as Crypto from 'expo-crypto';

import { SessionUser, User } from '@/types';
import { delay } from '@/utils/helpers';
import { getJSON, KEYS, removeKeys, setJSON } from './storage';

const normalize = (email: string) => email.trim().toLowerCase();

export function hashPassword(password: string): Promise<string> {
  return Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, `f1-palpites:${password}`);
}

const toSession = ({ passwordHash: _ignored, ...rest }: User): SessionUser => rest;

async function readUsers(): Promise<User[]> {
  return getJSON<User[]>(KEYS.users, []);
}

export async function listUsers(): Promise<SessionUser[]> {
  return (await readUsers()).map(toSession);
}

export async function register(
  name: string,
  email: string,
  password: string,
  favoriteTeamId: string,
): Promise<SessionUser> {
  await delay(300);
  const users = await readUsers();
  const e = normalize(email);
  if (users.some((u) => u.email === e)) {
    throw new Error('Já existe uma conta com esse e-mail.');
  }
  const user: User = {
    id: `u_${Date.now()}`,
    name: name.trim(),
    email: e,
    passwordHash: await hashPassword(password),
    favoriteTeamId,
  };
  await setJSON(KEYS.users, [...users, user]);
  await setJSON(KEYS.session, user.id);
  return toSession(user);
}

export async function login(email: string, password: string): Promise<SessionUser> {
  await delay(300);
  const users = await readUsers();
  const user = users.find((u) => u.email === normalize(email));
  const hash = await hashPassword(password);
  if (!user || user.passwordHash !== hash) {
    throw new Error('E-mail ou senha inválidos.');
  }
  await setJSON(KEYS.session, user.id);
  return toSession(user);
}

/** Lê o id salvo e devolve o usuário: é o que mantém o login após fechar o app. */
export async function restoreSession(): Promise<SessionUser | null> {
  const id = await getJSON<string | null>(KEYS.session, null);
  if (!id) return null;
  const user = (await readUsers()).find((u) => u.id === id);
  return user ? toSession(user) : null;
}

export async function logout(): Promise<void> {
  await removeKeys([KEYS.session]);
}

export type ProfilePatch = Partial<Pick<User, 'avatarUri' | 'favoriteTeamId'>>;

export async function updateProfile(userId: string, patch: ProfilePatch): Promise<SessionUser> {
  const users = await readUsers();
  const next = users.map((u) => (u.id === userId ? { ...u, ...patch } : u));
  await setJSON(KEYS.users, next);
  const updated = next.find((u) => u.id === userId);
  if (!updated) throw new Error('Usuário não encontrado.');
  return toSession(updated);
}
