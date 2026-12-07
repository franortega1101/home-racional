import type { z } from "zod";
import type {
  recurrentBuyLimitsSchema,
  recurrentBuySchema,
  recurrentBuysListSchema,
  updateRecurrentBuyInputSchema,
} from "./schemas";

export type RecurrentBuy = z.infer<typeof recurrentBuySchema>;

export type RecurrentBuyLimits = z.infer<typeof recurrentBuyLimitsSchema>;

export type RecurrentBuysList = z.infer<typeof recurrentBuysListSchema>;

export type UpdateRecurrentBuyInput = z.infer<typeof updateRecurrentBuyInputSchema>;
