import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import * as auth from '@/services/authService';
import { ensureSeed, resetDemo } from '@/services/seed';
import { SessionUser } from '@/types';

type AuthState = {
  user: SessionUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string, favoriteTeamId: string) => Promise<void>;
  signOut: () => Promise<void>;
  setAvatar: (uri: string | undefined) => Promise<void>;
  setFavoriteTeam: (teamId: string) => Promise<void>;
  resetDemoData: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);

  // qo abrir o app: cria dados demo (primeira vez) e restaura a sessão salva
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        await ensureSeed();
        const session = await auth.restoreSession();
        if (alive) setUser(session);
      } catch {
        if (alive) setUser(null);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    setUser(await auth.login(email, password));
  }, []);

  const signUp = useCallback(
    async (name: string, email: string, password: string, favoriteTeamId: string) => {
      setUser(await auth.register(name, email, password, favoriteTeamId));
    },
    [],
  );

  const signOut = useCallback(async () => {
    await auth.logout();
    setUser(null);
  }, []);

  const setAvatar = useCallback(
    async (uri: string | undefined) => {
      if (!user) return;
      setUser(await auth.updateProfile(user.id, { avatarUri: uri }));
    },
    [user],
  );

  const setFavoriteTeam = useCallback(
    async (teamId: string) => {
      if (!user) return;
      setUser(await auth.updateProfile(user.id, { favoriteTeamId: teamId }));
    },
    [user],
  );

  const resetDemoData = useCallback(async () => {
    await resetDemo();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, loading, signIn, signUp, signOut, setAvatar, setFavoriteTeam, resetDemoData }),
    [user, loading, signIn, signUp, signOut, setAvatar, setFavoriteTeam, resetDemoData],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de <AuthProvider>.');
  return ctx;
}
