import { SEARCH_MARKET, type SearchMarket } from "@racional/api/unified-search";

export const CATALOG_MARKET_SLUG = {
  US: "us",
  CL: "cl",
} as const;

export type CatalogMarketSlug = (typeof CATALOG_MARKET_SLUG)[keyof typeof CATALOG_MARKET_SLUG];

export const CATALOG_DEFAULT_MARKET: SearchMarket = SEARCH_MARKET.US;

export const CATALOG_DEFAULT_MARKET_SLUG: CatalogMarketSlug = CATALOG_MARKET_SLUG.US;

export const CATALOG_FILTER = {
  NONE: "",
  NEW: "new",
  STOCKS: "stocks",
  ETFS: "etfs",
} as const;

export type CatalogFilter = (typeof CATALOG_FILTER)[keyof typeof CATALOG_FILTER];

export const CATALOG_FILTERS: { value: CatalogFilter; label: string }[] = [
  { value: CATALOG_FILTER.NONE, label: "Todos" },
  { value: CATALOG_FILTER.NEW, label: "Recién añadidos" },
  { value: CATALOG_FILTER.STOCKS, label: "Empresas" },
  { value: CATALOG_FILTER.ETFS, label: "ETFs" },
];

export const CATALOG_NO_THEME = "";

export const CATALOG_SKELETON_ROWS = 8;

export const CATALOG_EXIT_PATH = "/home";

export const CATALOG_COPY = {
  title: "Stocks",
  searchPlaceholder: "Buscar",
  clear: "Limpiar",
  theme: "Tema",
  allThemes: "Todos los temas",
  filtersLabel: "Filtros",
  columnName: "Nombre",
  emptyQuery: "No se encontraron resultados para",
  empty: "No hay activos para mostrar.",
  close: "Cerrar",
} as const;
