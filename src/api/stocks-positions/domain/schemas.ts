import { z } from "zod";

const numberOrZero = z.number().nullish().transform((value) => value ?? 0);

export const positionSchema = z.object({
  assetId: z.string(),
  name: z.string().optional(),
  displayIcon: z.string().optional(),
  amountUSD: z.number(),
  amountUSDFormatted: z.string(),
  amountOfShares: z.number(),
  amountOfSharesFormatted: z.string(),
  availableAmountOfShares: z.number().optional(),
  availableAmountUSD: z.number().optional(),
  sharePriceOriginalCurrency: z.number(),
  avgCost: z.number().optional(),
  unrealizedPL: numberOrZero,
  unrealizedPLPercent: numberOrZero,
  unrealizedDayPL: numberOrZero,
  unrealizedDayPLPercent: numberOrZero,
  weight: numberOrZero,
  hasActiveRecurrentBuy: z.boolean().optional(),
});

export const stockPositionsSchema = z.object({
  positions: z.array(positionSchema),
});

export const liveStockPositionsSchema = z.object({
  positions: z.array(
    positionSchema.pick({
      assetId: true,
      amountUSD: true,
      amountUSDFormatted: true,
      amountOfShares: true,
      amountOfSharesFormatted: true,
      sharePriceOriginalCurrency: true,
      avgCost: true,
      unrealizedPL: true,
      unrealizedPLPercent: true,
      unrealizedDayPL: true,
      unrealizedDayPLPercent: true,
    }),
  ),
});

export const positionPurchaseSchema = z.object({
  date: z.string(),
  shares: z.number(),
  price: z.number(),
  amountUSD: z.number(),
  returnPercent: z.number(),
  dateLabel: z.string(),
  sharesLabel: z.string(),
  amountFormatted: z.string(),
  returnLabel: z.string(),
});

export const positionDetailSchema = z.object({
  assetId: z.string(),
  shares: z.number(),
  amount: z.number(),
  profit: z.number(),
  return: z.number(),
  dayReturn: z.number(),
  dayProfit: z.number(),
  costBasis: z.number(),
  priorClose: z.number().nullable(),
  investingSince: z.string().nullable(),
  lastUpdated: z.string().nullable(),
  purchases: z.array(positionPurchaseSchema),
  dividendsReceived: z.number(),
  price: z.number(),
  avgCost: z.number(),
  hasCostBasis: z.boolean(),
  dayChangePercent: z.number().nullable(),
  investingDays: z.number().nullable(),
  amountFormatted: z.string(),
  sharesFormatted: z.string(),
  priceFormatted: z.string(),
  costBasisFormatted: z.string(),
  avgCostFormatted: z.string(),
  profitFormatted: z.string(),
  returnFormatted: z.string(),
  priorCloseFormatted: z.string(),
  dayChangePercentFormatted: z.string(),
  dayProfitFormatted: z.string(),
  dividendsReceivedFormatted: z.string(),
  investingTimeLabel: z.string(),
});
