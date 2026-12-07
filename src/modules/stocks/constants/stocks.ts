import type { SegmentedControlOption, TableColumnWidth, TableMobileColumn } from "@racional/ui";

export const STOCKS_COPY = {
  title: "Mis Stocks",
  positionsTitle: "Mis Posiciones",
  buy: "Comprar",
  empty: "Aún no tienes acciones.",
  error: "No pudimos cargar tus posiciones.",
  retry: "Reintentar",
  showMore: "Ver más",
  showLess: "Ver menos",
  showAll: "Ver todas",
  shares: "acciones",
  perShare: "/acción",
  noResults: "No se encontraron resultados.",
  recurringBuy: "Compra recurrente activa",
  byValue: "Por valor inversión",
  today: "Hoy",
  sharesShort: "acc.",
  back: "Volver",
} as const;

export const GAIN_PERIOD = {
  TODAY: "today",
  TOTAL: "total",
} as const;

export type GainPeriod = (typeof GAIN_PERIOD)[keyof typeof GAIN_PERIOD];

export const GAIN_PERIOD_OPTIONS: SegmentedControlOption<GainPeriod>[] = [
  { value: GAIN_PERIOD.TODAY, label: "Hoy" },
  { value: GAIN_PERIOD.TOTAL, label: "Total" },
];

export const STOCKS_COLUMNS = {
  stocks: "Acciones",
  tickerName: "Ticker y Nombre",
  price: "Precio",
  value: "Valor Inversión",
  cost: "Costo",
  distribution: "Distribución",
  gainDay: "Ganancia hoy",
  gainTotal: "Ganancia total",
} as const;

export const STOCKS_VISIBLE_LIMIT = 8;

export const STOCKS_TABLE_COLUMNS: readonly TableColumnWidth[] = ["auto", "13%", "13%", "13%", "13%", "13%", "13%"];

export const STOCKS_MOBILE_COLUMNS: readonly TableMobileColumn[] = [
  "md",
  "hidden",
  "hidden",
  "auto",
  "hidden",
  "hidden",
  "hidden",
];

export const STOCKS_DISTRIBUTION_MIN_CHARS = 6;

export const STOCKS_COMPACT_TABLE_COLUMNS: readonly TableColumnWidth[] = ["auto", "sm", "md"];

export const STOCKS_COMPACT_MOBILE_COLUMNS: readonly TableMobileColumn[] = ["auto", "hidden", "md"];

export const STOCKS_DETAIL = {
  FULL: "full",
  COMPACT: "compact",
} as const;

export type StocksDetail = (typeof STOCKS_DETAIL)[keyof typeof STOCKS_DETAIL];

export const TABLE_EXPANSION = {
  NONE: "none",
  COLLAPSED: "collapsed",
  EXPANDED: "expanded",
} as const;

export type TableExpansion = (typeof TABLE_EXPANSION)[keyof typeof TABLE_EXPANSION];

export const STOCKS_PRICES = {
  LOADED: "loaded",
  LIVE: "live",
} as const;

export type StocksPrices = (typeof STOCKS_PRICES)[keyof typeof STOCKS_PRICES];
