import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { loadDemoDate, saveDemoDate } from '@/services/demoClock';

type ClockState = {
  /** Data simulada do modo demonstração, ou null quando ele está desligado. */
  demoDate: Date | null;
  /** "Agora" para as regras do app: a data simulada ou a data real do aparelho. */
  now: () => Date;
  setDemoDate: (date: Date | null) => Promise<void>;
};

const ClockContext = createContext<ClockState | null>(null);

export function ClockProvider({ children }: { children: ReactNode }) {
  const [demoDate, setDemoDateState] = useState<Date | null>(null);

  useEffect(() => {
    loadDemoDate()
      .then(setDemoDateState)
      .catch(() => setDemoDateState(null));
  }, []);

  const now = useCallback(() => demoDate ?? new Date(), [demoDate]);

  const setDemoDate = useCallback(async (date: Date | null) => {
    await saveDemoDate(date);
    setDemoDateState(date);
  }, []);

  const value = useMemo(() => ({ demoDate, now, setDemoDate }), [demoDate, now, setDemoDate]);

  return <ClockContext.Provider value={value}>{children}</ClockContext.Provider>;
}

export function useClock(): ClockState {
  const ctx = useContext(ClockContext);
  if (!ctx) throw new Error('useClock deve ser usado dentro de <ClockProvider>.');
  return ctx;
}
