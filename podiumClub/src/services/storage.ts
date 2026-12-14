import AsyncStorage from '@react-native-async-storage/async-storage';

export const KEYS = {
  users: 'f1:users',
  session: 'f1:session',
  palpites: 'f1:palpites',
  results: 'f1:results',
  seeded: 'f1:seeded',
  demoDate: 'f1:demoDate',
};

export async function getJSON<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    throw new Error('Não foi possível ler os dados do aparelho.');
  }
}

export async function setJSON<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {
    throw new Error('Não foi possível salvar os dados no aparelho.');
  }
}

export async function removeKeys(keys: string[]): Promise<void> {
  try {
    await AsyncStorage.multiRemove(keys);
  } catch {
    throw new Error('Não foi possível limpar os dados do aparelho.');
  }
}
