import { z } from "zod";
import {
  FAVORITES_SORT_BY,
  FAVORITES_SORT_DIRECTION,
  FAVORITES_SORT_PERIODS,
} from "../favorites-constants";

const timePointSchema = z.object({
  date: z.string(),
  amount: z.number(),
});

const performanceSchema = z.object({
  percentage: z.number(),
  amount: z.number(),
});

export const FAVORITE_CURRENCIES = ["USD", "CLP"] as const;

export const favoriteCardSchema = z.object({
  assetId: z.string(),
  assetName: z.string(),
  displayIcon: z.string().optional(),
  currency: z.enum(FAVORITE_CURRENCIES),
  price: z.number(),
  priceFormatted: z.string(),
  displayPeriod: z.string(),
  chart: z.array(timePointSchema),
  baseline: z.number(),
  performance: performanceSchema,
});

export const favoritesPaginationSchema = z.object({
  total: z.number(),
  limit: z.number(),
  offset: z.number(),
  hasMore: z.boolean(),
});

export const favoritesPageSchema = z.object({
  favorites: z.array(z.unknown()).transform((rows) =>
    rows.flatMap((row) => {
      const parsed = favoriteCardSchema.safeParse(row);
      return parsed.success ? [parsed.data] : [];
    }),
  ),
  pagination: favoritesPaginationSchema,
});

export const favoriteIdsSchema = z.object({
  assetIds: z.array(z.string()),
});

export const favoriteAssetIdSchema = z.object({
  assetId: z.string().min(1),
});

export const favoritesQuerySchema = z.object({
  sortPeriod: z.enum(FAVORITES_SORT_PERIODS),
  sortBy: z
    .enum([
      FAVORITES_SORT_BY.DEFAULT,
      FAVORITES_SORT_BY.NAME,
      FAVORITES_SORT_BY.PERFORMANCE,
    ])
    .optional(),
  direction: z
    .enum([FAVORITES_SORT_DIRECTION.ASC, FAVORITES_SORT_DIRECTION.DESC])
    .optional(),
  limit: z.number().int().positive().optional(),
  offset: z.number().int().nonnegative().optional(),
  search: z.string().optional(),
});
