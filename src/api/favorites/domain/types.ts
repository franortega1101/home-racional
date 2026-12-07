import type { DataResponse } from "../../lib/http/data-response";
import type { z } from "zod";
import type {
  favoriteCardSchema,
  favoriteIdsSchema,
  favoritesPageSchema,
  favoritesPaginationSchema,
  favoritesQuerySchema,
} from "./schemas";

export type FavoriteCard = z.infer<typeof favoriteCardSchema>;

export type FavoritesPagination = z.infer<typeof favoritesPaginationSchema>;

export type FavoritesPage = z.infer<typeof favoritesPageSchema>;

export type FavoriteIds = z.infer<typeof favoriteIdsSchema>;

export type FavoritesQuery = z.infer<typeof favoritesQuerySchema>;

export type FavoritesPageResponse = DataResponse<FavoritesPage>;

export type FavoriteIdsResponse = DataResponse<FavoriteIds>;
