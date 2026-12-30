"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { BalanceState, Bilingual, ComponentId, Lang, PlacedWeight } from "@/types";
import { DEFAULT_RIDER_MASS_MG, nextPieceKey, weightById } from "@/data/weights";
import { computeBalanceState } from "@/lib/simulation";
import { clampReading } from "@/lib/geometry";
import { uiText, type UIKey } from "@/data/ui";

/* -------------------------------------------------------------------------- */
/* Language + theme                                                           */
/* -------------------------------------------------------------------------- */

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: UIKey, vars?: Record<string, string | number>) => string;
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  ready: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

const LANG_KEY = "paulbunge.lang";
const THEME_KEY = "paulbunge.theme";

function readStored(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

const storeListeners = new Set<() => void>();

function emitStoreChange() {
  for (const listener of storeListeners) listener();
}

function subscribeToStore(listener: () => void) {
  storeListeners.add(listener);
  return () => {
    storeListeners.delete(listener);
  };
}

function writeStored(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage unavailable */
  }
  emitStoreChange();
}

/**
 * Reads a persisted preference. `getServerSnapshot` keeps the server and the
 * first hydration render identical; the client value is picked up right after.
 */
function useStoredPreference(key: string, fallback: string): [string, (value: string) => void] {
  const value = useSyncExternalStore(
    subscribeToStore,
    () => readStored(key) ?? fallback,
    () => fallback,
  );
  const setValue = useCallback((next: string) => writeStored(key, next), [key]);
  return [value, setValue];
}

/* -------------------------------------------------------------------------- */
/* Balance / experiment state                                                 */
/* -------------------------------------------------------------------------- */

export interface ExperimentState {
  active: boolean;
  samplePlaced: boolean;
  zeroed: boolean;
  equilibriumReached: boolean;
  finished: boolean;
  targetMassMg: number | null;
  targetLabel: Bilingual | null;
  seed: number | null;
}

export interface LabState {
  sampleMassMg: number | null;
  sampleLabel: Bilingual | null;
  weights: PlacedWeight[];
  riderMassMg: number;
  reading: number;
  arrested: boolean;
  glassOpen: boolean;
  levelOffset: number;
  selected: ComponentId | null;
  experiment: ExperimentState;
}

const LEVEL_TOLERANCE = 0.02;

export const INITIAL_STATE: LabState = {
  sampleMassMg: null,
  sampleLabel: null,
  weights: [],
  riderMassMg: DEFAULT_RIDER_MASS_MG,
  reading: 0,
  arrested: false,
  glassOpen: false,
  levelOffset: 0,
  selected: null,
  experiment: {
    active: false,
    samplePlaced: false,
    zeroed: false,
    equilibriumReached: false,
    finished: false,
    targetMassMg: null,
    targetLabel: null,
    seed: null,
  },
};

export type LabAction =
  | { type: "placeWeight"; defId: string }
  | { type: "removeWeight"; key: string }
  | { type: "clearWeights" }
  | { type: "setRiderMass"; massMg: number }
  | { type: "setReading"; reading: number }
  | { type: "toggleArrest" }
  | { type: "toggleGlass" }
  | { type: "setLevel"; offset: number }
  | { type: "select"; id: ComponentId | null }
  | { type: "startExperiment"; targetMassMg: number; seed: number; label: Bilingual }
  | { type: "placeSample" }
  | { type: "finishExperiment" }
  | { type: "resetBalance" }
  | { type: "setDemoSample"; massMg: number | null; label?: Bilingual | null };

function balanceOf(state: Pick<LabState, "sampleMassMg" | "weights" | "riderMassMg" | "reading" | "arrested">): BalanceState {
  return computeBalanceState({
    sampleMassMg: state.sampleMassMg ?? 0,
    weights: state.weights,
    riderMassMg: state.riderMassMg,
    reading: state.reading,
    arrested: state.arrested,
  });
}

/** Recomputes the derived experiment flags after any change. */
function refresh(state: LabState): LabState {
  const experiment = state.experiment;
  if (!experiment.active) return state;

  const balance = balanceOf(state);
  const levelled = Math.abs(state.levelOffset) <= LEVEL_TOLERANCE;
  const zeroed = experiment.samplePlaced
    ? experiment.zeroed
    : levelled && state.reading === 0 && state.weights.length === 0 && !state.arrested;

  const equilibriumReached =
    experiment.equilibriumReached || (experiment.samplePlaced && balance.isBalanced && !state.arrested);

  return {
    ...state,
    experiment: { ...experiment, zeroed, equilibriumReached },
  };
}

function startingLevelOffset(seed: number): number {
  const offset = (((seed * 37) % 11) - 5) / 6;
  return Math.abs(offset) < 0.1 ? 0.45 : offset;
}

export function labReducer(state: LabState, action: LabAction): LabState {
  switch (action.type) {
    case "placeWeight": {
      const def = weightById(action.defId);
      if (!def) return state;
      const used = state.weights.filter((piece) => piece.defId === def.id).length;
      if (used >= def.count) return state;
      const piece: PlacedWeight = { key: nextPieceKey(def, state.weights), defId: def.id, valueMg: def.valueMg };
      return refresh({ ...state, weights: [...state.weights, piece] });
    }
    case "removeWeight":
      return refresh({ ...state, weights: state.weights.filter((piece) => piece.key !== action.key) });
    case "clearWeights":
      return refresh({ ...state, weights: [] });
    case "setRiderMass":
      return refresh({ ...state, riderMassMg: action.massMg });
    case "setReading":
      return refresh({ ...state, reading: clampReading(action.reading) });
    case "toggleArrest":
      return refresh({ ...state, arrested: !state.arrested });
    case "toggleGlass":
      return { ...state, glassOpen: !state.glassOpen };
    case "setLevel":
      return refresh({ ...state, levelOffset: Math.max(-1, Math.min(1, action.offset)) });
    case "select":
      return { ...state, selected: action.id };
    case "startExperiment": {
      const fresh: LabState = {
        ...state,
        weights: [],
        reading: 0,
        arrested: true,
        glassOpen: false,
        sampleMassMg: null,
        sampleLabel: null,
        selected: null,
        levelOffset: startingLevelOffset(action.seed),
        experiment: {
          active: true,
          samplePlaced: false,
          zeroed: false,
          equilibriumReached: false,
          finished: false,
          targetMassMg: action.targetMassMg,
          targetLabel: action.label,
          seed: action.seed,
        },
      };
      return refresh(fresh);
    }
    case "placeSample": {
      const { experiment } = state;
      if (!experiment.active || experiment.samplePlaced || experiment.targetMassMg === null) return state;
      return refresh({
        ...state,
        sampleMassMg: experiment.targetMassMg,
        sampleLabel: experiment.targetLabel,
        experiment: { ...experiment, samplePlaced: true },
      });
    }
    case "finishExperiment": {
      const { experiment } = state;
      if (!experiment.active || experiment.finished) return state;
      const balance = balanceOf(state);
      if (!experiment.samplePlaced || state.arrested || !balance.isBalanced) return state;
      return { ...state, experiment: { ...experiment, finished: true } };
    }
    case "resetBalance":
      return {
        ...state,
        weights: [],
        reading: 0,
        arrested: false,
        glassOpen: false,
        sampleMassMg: null,
        sampleLabel: null,
        levelOffset: 0,
        experiment: { ...INITIAL_STATE.experiment },
      };
    case "setDemoSample":
      if (state.experiment.active) return state;
      return {
        ...state,
        sampleMassMg: action.massMg,
        sampleLabel: action.label ?? null,
      };
    default:
      return state;
  }
}

interface LabContextValue {
  state: LabState;
  balance: BalanceState;
  dispatch: React.Dispatch<LabAction>;
}

const LabContext = createContext<LabContextValue | null>(null);

/* -------------------------------------------------------------------------- */
/* Providers                                                                  */
/* -------------------------------------------------------------------------- */

function defaultLang(): string {
  if (typeof navigator === "undefined") return "en";
  return navigator.language.toLowerCase().startsWith("bn") ? "bn" : "en";
}

function defaultTheme(): string {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [storedLang, setStoredLang] = useStoredPreference(LANG_KEY, defaultLang());
  const [storedTheme, setStoredTheme] = useStoredPreference(THEME_KEY, defaultTheme());

  const lang: Lang = storedLang === "bn" ? "bn" : "en";
  const theme: "light" | "dark" = storedTheme === "dark" ? "dark" : "light";

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const setLang = useCallback(
    (next: Lang) => {
      setStoredLang(next);
    },
    [setStoredLang],
  );

  const setTheme = useCallback(
    (next: "light" | "dark") => {
      setStoredTheme(next);
    },
    [setStoredTheme],
  );

  const t = useCallback(
    (key: UIKey, vars?: Record<string, string | number>) => uiText(key, lang, vars),
    [lang],
  );

  const appValue = useMemo<AppContextValue>(
    () => ({ lang, setLang, t, theme, setTheme, ready: true }),
    [lang, setLang, t, theme, setTheme],
  );

  return (
    <AppContext.Provider value={appValue}>
      <LabProvider>{children}</LabProvider>
    </AppContext.Provider>
  );
}

function LabProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(labReducer, INITIAL_STATE);
  const balance = useMemo(() => balanceOf(state), [state]);
  const value = useMemo<LabContextValue>(() => ({ state, balance, dispatch }), [state, balance]);
  return <LabContext.Provider value={value}>{children}</LabContext.Provider>;
}

/* -------------------------------------------------------------------------- */
/* Hooks                                                                      */
/* -------------------------------------------------------------------------- */

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside <AppProviders>");
  return context;
}

export function useLab(): LabContextValue {
  const context = useContext(LabContext);
  if (!context) throw new Error("useLab must be used inside <LabProviders>");
  return context;
}