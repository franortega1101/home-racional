// Prototipo: las imágenes de public/ de racional web se importan desde src/static.
import staticAsset5 from "@/static/favorites/empty-detail.webp";
import type { FavoritesSortPeriod } from "@racional/api/favorites";

export const FAVORITES_COPY = {
  title: "Favoritos",
  seeAll: "Ver todo",
  searchPlaceholder: "Buscar",
  emptyTitle: "Crea tu lista de favoritos",
  emptyDescription:
    "Mantente al tanto de los precios agregando tus Stocks favoritas",
  emptyAction: "Agregar a favoritos",
  emptyFiltered: "No encontramos favoritos para tu búsqueda.",
  error: "No pudimos cargar tus favoritos.",
  emptyDetail: "Selecciona una acción para ver su información",
} as const;

export const FAVORITES_SEARCH_DEBOUNCE_MS = 300;
export const FAVORITES_HOME_CARD_LIMIT = 5;
export const FAVORITE_ROW_HEIGHT = 80;

export const FAVORITES_IMAGES = {
  emptyDetail: staticAsset5,
} as const;

export const FAVORITES_PERIOD_LABELS: Record<FavoritesSortPeriod, string> = {
  "1D": "Hoy",
  MTD: "Mes actual",
  "1M": "1 mes",
  YTD: "En el año",
  "1A": "1 año",
  "5A": "5 años",
};

export const FAVORITES_PERIOD_OPTIONS: {
  value: FavoritesSortPeriod;
  label: string;
}[] = [
  { value: "1D", label: FAVORITES_PERIOD_LABELS["1D"] },
  { value: "MTD", label: FAVORITES_PERIOD_LABELS.MTD },
  { value: "1M", label: FAVORITES_PERIOD_LABELS["1M"] },
  { value: "YTD", label: FAVORITES_PERIOD_LABELS.YTD },
  { value: "1A", label: FAVORITES_PERIOD_LABELS["1A"] },
  { value: "5A", label: FAVORITES_PERIOD_LABELS["5A"] },
];
