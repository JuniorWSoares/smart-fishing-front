import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { setToken } from '../shared/api/client';
import { readStorage, writeStorage } from '../shared/lib/storage';
import type { Spot, User } from '../shared/types';

interface SessionValue {
  user: User | null;
  spot: Spot | null;
  setUser: (user: User | null) => void;
  setSpot: (spot: Spot | null) => void;
  logout: () => void;
}

const USER_KEY = 'smartfishing.user';
const SPOT_KEY = 'smartfishing.spot';

const SessionContext = createContext<SessionValue | null>(null);

/** Guarda o usuário logado e o local (spot) ativo, persistidos no navegador. */
export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(() => readStorage<User>(USER_KEY));
  const [spot, setSpotState] = useState<Spot | null>(() => readStorage<Spot>(SPOT_KEY));

  const setUser = useCallback((next: User | null) => {
    setUserState(next);
    writeStorage(USER_KEY, next);
  }, []);

  const setSpot = useCallback((next: Spot | null) => {
    setSpotState(next);
    writeStorage(SPOT_KEY, next);
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    setSpot(null);
  }, [setUser, setSpot]);

  const value = useMemo(
    () => ({ user, spot, setUser, setSpot, logout }),
    [user, spot, setUser, setSpot, logout],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession deve ser usado dentro de <SessionProvider>');
  return ctx;
}
