export const SEARCH_DEBOUNCE_MS = 200;
export const SEARCH_MIN_QUERY_LENGTH = 1;
export const SEARCH_ROW_HEIGHT = 64;
export const SEARCH_RECENT_MAX = 8;
export const SEARCH_RECOMMENDED_MAX = 20;
export const SEARCH_INPUT_ID = "app-search-input";

export const SEARCH_KEYS = {
  open: "Mod+K",
  close: "Escape",
  next: "ArrowDown",
  previous: "ArrowUp",
  select: "Enter",
} as const;

export type SearchCategory = "all" | "stocks" | "etfs" | "favorites";

export const SEARCH_CATEGORIES: { value: SearchCategory; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "stocks", label: "Empresas" },
  { value: "etfs", label: "ETFs" },
  { value: "favorites", label: "Favoritos" },
];

export const GUEST_SEARCH_CATEGORIES = SEARCH_CATEGORIES.filter(
  (category) => category.value !== "favorites",
);

export const SEARCH_COPY = {
  title: "Buscar",
  trigger: "Buscar",
  placeholder: "Buscar empresas y ETFs",
  clear: "Limpiar",
  remove: "Quitar",
  recentTitle: "Búsquedas recientes",
  recommendedTitle: "Sugeridos",
  emptyResults: "No se encontraron resultados para",
  emptyFavorites: "Aún no tienes favoritos.",
  loadMore: "Cargar más",
  searching: "Buscando…",
  searchFailed: "No pudimos buscar. Intenta de nuevo.",
  errorMessage: "No pudimos cargar el buscador.",
  retry: "Reintentar",
  newBadge: "Nuevo",
} as const;
