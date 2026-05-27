import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { apiFetch } from '@/lib/api';
import type { User } from '@/types';

const STORAGE_KEY = 'paper-tracker-auth';

interface StoredAuth { token: string; user: User }

interface AuthContextValue {
  token: string | null;
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

function readStored(): StoredAuth | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredAuth) : null;
  } catch { return null; }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StoredAuth | null>(() => readStored());

  useEffect(() => {
    if (state) localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    else localStorage.removeItem(STORAGE_KEY);
  }, [state]);

  const login = useCallback(async (email: string, password: string) => {
    const data = await apiFetch<StoredAuth>('/auth/login', {
      method: 'POST', body: JSON.stringify({ email, password }), auth: false,
    });
    setState(data);
  }, []);

  const signup = useCallback(async (email: string, password: string) => {
    const data = await apiFetch<StoredAuth>('/auth/signup', {
      method: 'POST', body: JSON.stringify({ email, password }), auth: false,
    });
    setState(data);
  }, []);

  const logout = useCallback(() => setState(null), []);

  const value = useMemo<AuthContextValue>(() => ({
    token: state?.token ?? null,
    user: state?.user ?? null,
    login, signup, logout,
  }), [state, login, signup, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
