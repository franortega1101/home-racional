import { z } from "zod";

export const walletSummarySchema = z.object({
  totalAmount: z.number(),
  totalAmountFormatted: z.string(),
  buyingPower: z.number(),
  buyingPowerFormatted: z.string(),
  cashInAccount: z.number(),
  cashInAccountFormatted: z.string(),
  cashAvailableForWithdrawal: z.number(),
  cashAvailableForWithdrawalFormatted: z.string(),
  investedAmount: z.number(),
  investedAmountFormatted: z.string(),
  totalDividends: z.number(),
  totalDividendsFormatted: z.string(),
  totalBoostInterests: z.number(),
  totalBoostInterestsFormatted: z.string(),
  lastUpdated: z.string(),
});
