import { z } from "zod";

export const userStatusSchema = z.object({
  canInvest: z.boolean(),
  infoComplete: z.boolean().optional(),
  kycCompleted: z.boolean().optional(),
  hasDeposited: z.boolean(),
  hasEverHadStocks: z.boolean(),
  hasEverHadPortfolios: z.boolean(),
  drivewealthAccess: z.boolean().optional(),
  hasDrivewealthAccount: z.boolean().optional(),
  hasAcceptedStockFirstBuyDisclaimer: z.boolean().optional(),
  hasOperationInProgress: z.boolean().optional(),
});
