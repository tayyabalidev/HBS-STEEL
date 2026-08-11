"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type AuthUser = {
  name: string;
  email: string;
  phone: string;
  company: string;
};

type AuthContextValue = {
  user: AuthUser | null;
  isReady: boolean;
  login: (email: string, password: string) => Promise<{ ok: true } | { ok: false; error: string }>;
  logout: () => void;
  updateProfile: (data: Partial<AuthUser>) => void;
};

const STORAGE_KEY = "hbs-auth-user";
const AuthContext = createContext<AuthContextValue | null>(null);

let memoryUser: AuthUser | null = null;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function readStoredUser(): AuthUser | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

/** Must return a stable reference — never JSON.parse on every read. */
function getSnapshot() {
  return memoryUser;
}

function getServerSnapshot() {
  return null;
}

function persist(next: AuthUser | null) {
  memoryUser = next;
  if (typeof window !== "undefined") {
    if (next) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }
  emit();
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const user = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      memoryUser = readStoredUser();
      emit();
      setIsReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 350));
    const normalized = email.trim().toLowerCase();
    if (!normalized || !normalized.includes("@") || password.trim().length < 4) {
      return { ok: false as const, error: "Enter a valid email and password (min 4 characters)." };
    }

    const existing = readStoredUser();
    const nextUser: AuthUser = {
      name: existing?.email === normalized && existing.name ? existing.name : normalized.split("@")[0],
      email: normalized,
      phone: existing?.email === normalized ? existing.phone : "",
      company: existing?.email === normalized ? existing.company : "",
    };
    persist(nextUser);
    return { ok: true as const };
  }, []);

  const logout = useCallback(() => {
    persist(null);
  }, []);

  const updateProfile = useCallback((data: Partial<AuthUser>) => {
    if (!memoryUser) {
      return;
    }
    persist({ ...memoryUser, ...data });
  }, []);

  const value = useMemo(
    () => ({
      user,
      isReady,
      login,
      logout,
      updateProfile,
    }),
    [user, isReady, login, logout, updateProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
