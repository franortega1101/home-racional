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

// Prototipo de la sección de portafolios del home (Control = el home real).
export const PROTOTIPO = { CONTROL: "control", TEST_A: "test-a", TEST_B: "test-b" } as const;
export type Prototipo = (typeof PROTOTIPO)[keyof typeof PROTOTIPO];

export const PROTOTIPO_TITLE: Record<Prototipo, string> = {
  control: "Home - Control",
  "test-a": "Home - Test A",
  "test-b": "Home - Test B",
};

export interface ScenarioState {
  prototipo: Prototipo;
  // Id del portafolio cuyo detalle se muestra; null = home.
  portafolio: string | null;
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
  prototipo: PROTOTIPO.CONTROL,
  portafolio: null,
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
  promo: false,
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
  state.prototipo = pick(params.get("prototipo"), PROTOTIPO) ?? state.prototipo;
  state.portafolio = params.get("portafolio") || null;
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

// Navegar al detalle usa pushState para que el botón "atrás" del navegador vuelva al home.
let pushNext = false;

function writeHash(state: ScenarioState): void {
  const params = new URLSearchParams({
    prototipo: state.prototipo,
    carga: state.load,
    orden: state.order,
    mercado: state.market,
    depositos: state.pending,
    alertTone: state.alertTone,
  });
  for (const key of BOOLEAN_KEYS) params.set(key, state[key] ? "1" : "0");
  if (state.portafolio) params.set("portafolio", state.portafolio);
  const url = `#${params.toString()}`;
  if (pushNext) window.history.pushState(null, "", url);
  else window.history.replaceState(null, "", url);
  pushNext = false;
  document.title = PROTOTIPO_TITLE[state.prototipo];
}

export const scenarioStore = new Store<ScenarioState>(readHash());

if (typeof window !== "undefined") {
  scenarioStore.subscribe(() => writeHash(scenarioStore.state));
  window.addEventListener("hashchange", () => scenarioStore.setState(() => readHash()));
  document.title = PROTOTIPO_TITLE[scenarioStore.state.prototipo];
}

export function setScenario(update: (state: ScenarioState) => ScenarioState): void {
  scenarioStore.setState(update);
}

export function useScenario<T>(select: (state: ScenarioState) => T): T {
  return useSelector(scenarioStore, select);
}

export function goToPortfolio(portafolio: string | null): void {
  pushNext = true;
  scenarioStore.setState((state) => ({ ...state, portafolio }));
  window.scrollTo(0, 0);
}
