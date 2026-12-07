import { Store } from "@tanstack/store";
import { useSelector } from "@tanstack/react-store";
import { HOME_PRODUCT_ORDER, type HomeProductOrder } from "@racional/api/user";

// Estado de carga del home: HomeView envuelve todo en un QueryBoundary con HomeSkeleton y HomeError.
export const LOAD = { READY: "listo", LOADING: "cargando", ERROR: "error" } as const;
export type Load = (typeof LOAD)[keyof typeof LOAD];

export const MARKET = { OPEN: "abierto", CLOSED: "cerrado" } as const;
export type Market = (typeof MARKET)[keyof typeof MARKET];

// Depósitos por distribuir (DepositBanner): ninguno, uno o varios.
export const PENDING = { NONE: "ninguno", ONE: "uno", MANY: "varios" } as const;
export type Pending = (typeof PENDING)[keyof typeof PENDING];

export const ALERT_TONE = { INFO: "info", SUCCESS: "success", WARNING: "warning", ERROR: "error" } as const;
export type AlertTone = (typeof ALERT_TONE)[keyof typeof ALERT_TONE];

export interface ScenarioState {
  load: Load;
  order: HomeProductOrder;
  market: Market;
  pending: Pending;
  favorites: boolean;
  // Banners con su nombre real en el código (BANNER_TYPE del BFF).
  campaign: boolean;
  alert: boolean;
  alertTone: AlertTone;
  proCta: boolean;
  proCheckbox: boolean;
  promo: boolean;
  boost: boolean;
  withdrawalError: boolean;
  hidden: boolean;
  dark: boolean;
}

export const DEFAULT_SCENARIO: ScenarioState = {
  load: LOAD.READY,
  order: HOME_PRODUCT_ORDER.BY_AMOUNT,
  market: MARKET.OPEN,
  pending: PENDING.NONE,
  favorites: true,
  campaign: false,
  alert: false,
  alertTone: ALERT_TONE.INFO,
  proCta: false,
  proCheckbox: false,
  promo: true,
  boost: false,
  withdrawalError: false,
  hidden: false,
  dark: false,
};

export const BOOLEAN_KEYS = [
  "favorites",
  "campaign",
  "alert",
  "proCta",
  "proCheckbox",
  "promo",
  "boost",
  "withdrawalError",
  "hidden",
  "dark",
] as const;

export type BooleanKey = (typeof BOOLEAN_KEYS)[number];

function pick<T extends string>(value: string | null, options: Record<string, T>): T | undefined {
  return Object.values(options).find((option) => option === value);
}

function readHash(): ScenarioState {
  if (typeof window === "undefined") return DEFAULT_SCENARIO;
  const params = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const state: ScenarioState = { ...DEFAULT_SCENARIO };
  state.load = pick(params.get("carga"), LOAD) ?? state.load;
  state.order = pick(params.get("orden"), HOME_PRODUCT_ORDER) ?? state.order;
  state.market = pick(params.get("mercado"), MARKET) ?? state.market;
  state.pending = pick(params.get("depositos"), PENDING) ?? state.pending;
  state.alertTone = pick(params.get("alertTone"), ALERT_TONE) ?? state.alertTone;
  for (const key of BOOLEAN_KEYS) {
    const value = params.get(key);
    if (value === "1") state[key] = true;
    if (value === "0") state[key] = false;
  }
  return state;
}

function writeHash(state: ScenarioState): void {
  const params = new URLSearchParams({
    carga: state.load,
    orden: state.order,
    mercado: state.market,
    depositos: state.pending,
    alertTone: state.alertTone,
  });
  for (const key of BOOLEAN_KEYS) params.set(key, state[key] ? "1" : "0");
  window.history.replaceState(null, "", `#${params.toString()}`);
}

export const scenarioStore = new Store<ScenarioState>(readHash());

if (typeof window !== "undefined") {
  scenarioStore.subscribe(() => writeHash(scenarioStore.state));
  window.addEventListener("hashchange", () => scenarioStore.setState(() => readHash()));
}

export function setScenario(update: (state: ScenarioState) => ScenarioState): void {
  scenarioStore.setState(update);
}

export function useScenario<T>(select: (state: ScenarioState) => T): T {
  return useSelector(scenarioStore, select);
}
