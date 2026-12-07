import { z } from "zod";
import { ORDER_PERIODICITY_VALUES } from "../../orders/domain/schemas";
import { MIN_ORDER_AMOUNT_USD } from "../../orders/orders-constants";
import { RECURRENT_BUY_STATUS } from "../recurrent-buys-constants";

const RECURRENT_BUY_STATUS_VALUES = [
  RECURRENT_BUY_STATUS.ACTIVE,
  RECURRENT_BUY_STATUS.INACTIVE,
] as const;

export const recurrentBuySchema = z.object({
  id: z.string(),
  assetId: z.string(),
  assetName: z.string(),
  assetIconUrl: z.string().nullish(),
  amount: z.number(),
  amountFormatted: z.string(),
  frequency: z.enum(ORDER_PERIODICITY_VALUES),
  frequencyLabel: z.string(),
  executionDay: z.number(),
  executionDayLabel: z.string(),
  startDate: z.string(),
  startDateFormatted: z.string(),
  status: z.enum(RECURRENT_BUY_STATUS_VALUES),
  statusLabel: z.string(),
  createdAt: z.string(),
});

export const recurrentBuyLimitsSchema = z.object({
  maxRecurrentBuys: z.number(),
  currentCount: z.number(),
  canCreateMore: z.boolean(),
});

export const recurrentBuysListSchema = z.object({
  recurrentBuys: z.array(recurrentBuySchema),
  limits: recurrentBuyLimitsSchema.nullish(),
});

export const recurrentBuyIdInputSchema = z.object({ id: z.string().min(1) });

export const updateRecurrentBuyInputSchema = z.object({
  id: z.string().min(1),
  amount: z.number().min(MIN_ORDER_AMOUNT_USD).optional(),
  frequency: z.enum(ORDER_PERIODICITY_VALUES).optional(),
  startDate: z.string().optional(),
  status: z.enum(RECURRENT_BUY_STATUS_VALUES).optional(),
});
