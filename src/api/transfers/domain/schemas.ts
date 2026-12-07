import { z } from "zod";
import { WITHDRAWAL_SCOPE_VALUES } from "../../withdrawals/withdrawals-constants";
import { SELL_OPTION, SELL_OPTION_VALUES, TRANSFER_KIND } from "../transfers-constants";

const sellSchema = z.object({
  sellOption: z.enum(SELL_OPTION_VALUES),
  assetId: z.string().min(1).optional(),
});

const portfolioToPortfolioSchema = sellSchema.extend({
  kind: z.literal(TRANSFER_KIND.PORTFOLIO_TO_PORTFOLIO),
  sourcePortfolioId: z.string().min(1),
  destinationPortfolioId: z.string().min(1),
  amount: z.number().int().positive(),
  isLowRisk: z.boolean().optional(),
});

const portfolioToStocksSchema = sellSchema.extend({
  kind: z.literal(TRANSFER_KIND.PORTFOLIO_TO_STOCKS),
  sourcePortfolioId: z.string().min(1),
  amount: z.number().int().positive(),
});

const stocksToPortfolioSchema = z.object({
  kind: z.literal(TRANSFER_KIND.STOCKS_TO_PORTFOLIO),
  destinationPortfolioId: z.string().min(1),
  amountUSD: z.number().positive(),
});

export const transferInputSchema = z
  .discriminatedUnion("kind", [
    portfolioToPortfolioSchema,
    portfolioToStocksSchema,
    stocksToPortfolioSchema,
  ])
  .refine(
    (input) =>
      input.kind === TRANSFER_KIND.STOCKS_TO_PORTFOLIO ||
      input.sellOption !== SELL_OPTION.ONE_ASSET ||
      Boolean(input.assetId),
    { message: "assetId is required for ONE_ASSET" },
  );

export const createTransferInputSchema = z.intersection(
  transferInputSchema,
  z.object({ scope: z.enum(WITHDRAWAL_SCOPE_VALUES) }),
);

const previewAssetSchema = z.object({
  assetId: z.string(),
  estimatedAmount: z.number(),
  estimatedAmountFormatted: z.string(),
  estimatedShares: z.number(),
  price: z.number(),
  priceFormatted: z.string(),
});

const disclaimerSchema = z.object({
  kind: z.enum(["info", "warning"]),
  section: z.enum(["sell", "buy"]),
  text: z.string(),
});

export const transferPreviewSchema = z.object({
  sellBreakdown: z.array(previewAssetSchema),
  buyBreakdown: z.array(previewAssetSchema),
  onlyCashExcess: z.boolean().optional(),
  fxRate: z.number().optional(),
  disclaimers: z.array(disclaimerSchema).optional(),
});

export const createTransferResultSchema = z.object({
  withdrawalId: z.string(),
  status: z.string().optional(),
  amountFormatted: z.string().optional(),
  amountUSDFormatted: z.string().optional(),
  destinationPortfolioName: z.string().optional(),
});

export const ensureLowRiskInputSchema = z.object({
  initialInvestmentAmount: z.number().int().positive(),
});

export const ensureLowRiskResultSchema = z.object({
  portfolioId: z.string(),
  portfolioName: z.string(),
  created: z.boolean(),
});
