import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { useAuth } from '@/contexts/AuthContext';
import { listUsers } from '@/services/authService';
import * as service from '@/services/palpiteService';
import { SCORING } from '@/services/scoring';
import { OfficialResult, Palpite, PredictionFields, SessionUser } from '@/types';

type SaveInput = service.PalpiteInput & { id?: string };

type PalpitesState = {
  palpites: Palpite[];
  results: Record<number, OfficialResult>;
  users: SessionUser[];
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
  savePalpite: (input: SaveInput) => Promise<void>;
  removePalpite: (id: string) => Promise<void>;
  saveResult: (round: number, fields: PredictionFields) => Promise<void>;
  removeResult: (round: number) => Promise<void>;
};

const PalpitesContext = createContext<PalpitesState | null>(null);

export function PalpitesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [palpites, setPalpites] = useState<Palpite[]>([]);
  const [results, setResults] = useState<Record<number, OfficialResult>>({});
  const [users, setUsers] = useState<SessionUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    try {
      setError(null);
      const [p, r, u] = await Promise.all([
        service.listPalpites(),
        service.listResults(),
        listUsers(),
      ]);
      setPalpites(p);
      setResults(r);
      setUsers(u);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao carregar os dados.');
    }
  }, []);

  // Recarrega sempre que o usuário muda (login, logout, troca de avatar).
  useEffect(() => {
    if (!user) {
      setPalpites([]);
      setResults({});
      setUsers([]);
      return;
    }
    setLoading(true);
    reload().finally(() => setLoading(false));
  }, [user, reload]);

  const savePalpite = useCallback(
    async ({ id, ...input }: SaveInput) => {
      if (!user) throw new Error('Sessão expirada. Entre novamente.');
      if (input.confidence === 3) {
        const used = palpites.filter(
          (p) => p.userId === user.id && p.confidence === 3 && p.id !== id,
        ).length;
        if (used >= SCORING.maxGoldenChips) {
          throw new Error(`Você já usou as ${SCORING.maxGoldenChips} Fichas Douradas da temporada.`);
        }
      }
      if (id) await service.updatePalpite(id, input);
      else await service.createPalpite(user.id, input);
      await reload();
    },
    [user, palpites, reload],
  );

  const removePalpite = useCallback(
    async (id: string) => {
      await service.deletePalpite(id);
      await reload();
    },
    [reload],
  );

  const saveResult = useCallback(
    async (round: number, fields: PredictionFields) => {
      await service.saveResult(round, fields);
      await reload();
    },
    [reload],
  );

  const removeResult = useCallback(
    async (round: number) => {
      await service.deleteResult(round);
      await reload();
    },
    [reload],
  );

  const value = useMemo(
    () => ({ palpites, results, users, loading, error, reload, savePalpite, removePalpite, saveResult, removeResult }),
    [palpites, results, users, loading, error, reload, savePalpite, removePalpite, saveResult, removeResult],
  );

  return <PalpitesContext.Provider value={value}>{children}</PalpitesContext.Provider>;
}

export function usePalpites(): PalpitesState {
  const ctx = useContext(PalpitesContext);
  if (!ctx) throw new Error('usePalpites deve ser usado dentro de <PalpitesProvider>.');
  return ctx;
}
