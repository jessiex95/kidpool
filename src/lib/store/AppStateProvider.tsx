"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ProtectGoal } from "@/lib/data/types";

const STORAGE_KEY = "donotaime:v1";

interface CompletionRecord {
  completedAt: string;
}

interface PersistedState {
  onboardingComplete: boolean;
  goals: ProtectGoal[];
  services: string[];
  completions: Record<string, CompletionRecord>;
  lastReviewed: string | null;
}

const defaultState: PersistedState = {
  onboardingComplete: false,
  goals: [],
  services: [],
  completions: {},
  lastReviewed: null,
};

interface AppStateContextValue extends PersistedState {
  isHydrated: boolean;
  setGoals: (goals: ProtectGoal[]) => void;
  setServices: (services: string[]) => void;
  finishOnboarding: () => void;
  markComplete: (controlId: string) => void;
  markIncomplete: (controlId: string) => void;
  touchLastReviewed: () => void;
  resetAll: () => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

function loadState(): PersistedState {
  if (typeof window === "undefined") return defaultState;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return { ...defaultState, ...parsed };
  } catch {
    return defaultState;
  }
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(defaultState);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    // One-time sync from localStorage (an external system) on mount — avoids
    // an SSR/client hydration mismatch, since window isn't available server-side.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(loadState());
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // localStorage may be unavailable (private browsing, quota) — fail silently.
    }
  }, [state, isHydrated]);

  const setGoals = useCallback((goals: ProtectGoal[]) => {
    setState((s) => ({ ...s, goals }));
  }, []);

  const setServices = useCallback((services: string[]) => {
    setState((s) => ({ ...s, services }));
  }, []);

  const finishOnboarding = useCallback(() => {
    setState((s) => ({
      ...s,
      onboardingComplete: true,
      lastReviewed: new Date().toISOString(),
    }));
  }, []);

  const markComplete = useCallback((controlId: string) => {
    setState((s) => ({
      ...s,
      completions: {
        ...s.completions,
        [controlId]: { completedAt: new Date().toISOString() },
      },
      lastReviewed: new Date().toISOString(),
    }));
  }, []);

  const markIncomplete = useCallback((controlId: string) => {
    setState((s) => {
      const completions = { ...s.completions };
      delete completions[controlId];
      return { ...s, completions, lastReviewed: new Date().toISOString() };
    });
  }, []);

  const touchLastReviewed = useCallback(() => {
    setState((s) => ({ ...s, lastReviewed: new Date().toISOString() }));
  }, []);

  const resetAll = useCallback(() => {
    setState(defaultState);
  }, []);

  const value = useMemo<AppStateContextValue>(
    () => ({
      ...state,
      isHydrated,
      setGoals,
      setServices,
      finishOnboarding,
      markComplete,
      markIncomplete,
      touchLastReviewed,
      resetAll,
    }),
    [
      state,
      isHydrated,
      setGoals,
      setServices,
      finishOnboarding,
      markComplete,
      markIncomplete,
      touchLastReviewed,
      resetAll,
    ]
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return ctx;
}
