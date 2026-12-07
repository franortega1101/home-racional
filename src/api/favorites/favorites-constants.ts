export const FAVORITES_STALE_TIME_MS = 15 * 60 * 1000;

export const FAVORITES_PAGE_SIZE = 20;

export const MAX_HOME_FAVORITES = 9;

export const FAVORITES_SORT_PERIODS = [
  "1D",
  "MTD",
  "1M",
  "YTD",
  "1A",
  "5A",
] as const;

export type FavoritesSortPeriod = (typeof FAVORITES_SORT_PERIODS)[number];

export const FAVORITES_DEFAULT_SORT_PERIOD: FavoritesSortPeriod = "1D";

export const FAVORITES_SORT_BY = {
  DEFAULT: "default",
  NAME: "name",
  PERFORMANCE: "performance",
} as const;

export type FavoritesSortBy =
  (typeof FAVORITES_SORT_BY)[keyof typeof FAVORITES_SORT_BY];

export const FAVORITES_SORT_DIRECTION = {
  ASC: "asc",
  DESC: "desc",
} as const;

export type FavoritesSortDirection =
  (typeof FAVORITES_SORT_DIRECTION)[keyof typeof FAVORITES_SORT_DIRECTION];

export const FAVORITES_HOME_PARAMS = {
  sortPeriod: FAVORITES_DEFAULT_SORT_PERIOD,
  sortBy: FAVORITES_SORT_BY.PERFORMANCE,
  direction: FAVORITES_SORT_DIRECTION.DESC,
  limit: MAX_HOME_FAVORITES,
} as const;

export const favoritesKeys = {
  all: ["favorites"] as const,
  ids: () => [...favoritesKeys.all, "ids"] as const,
  home: () => [...favoritesKeys.all, "home"] as const,
  lists: () => [...favoritesKeys.all, "list"] as const,
  list: (params: Record<string, string>) =>
    [...favoritesKeys.lists(), params] as const,
};
