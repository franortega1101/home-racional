import type { z } from "zod";
import type { PRO_PORTFOLIOS_CAMPAIGN_PROMPT } from "../pro-portfolios-campaign-constants";
import type {
  dismissProPortfoliosCampaignModalResultSchema,
  markProPortfoliosCampaignSheetShownResultSchema,
  proPortfoliosCampaignModalSchema,
  proPortfoliosCampaignSchema,
} from "./schemas";

export type ProPortfoliosCampaign = z.infer<typeof proPortfoliosCampaignSchema>;
export type ProPortfoliosCampaignVariant = z.infer<
  typeof proPortfoliosCampaignModalSchema
>["variant"];
export type ProPortfoliosCampaignPrompt =
  (typeof PRO_PORTFOLIOS_CAMPAIGN_PROMPT)[keyof typeof PRO_PORTFOLIOS_CAMPAIGN_PROMPT];
export type DismissProPortfoliosCampaignModalResult = z.infer<
  typeof dismissProPortfoliosCampaignModalResultSchema
>;
export type MarkProPortfoliosCampaignSheetShownResult = z.infer<
  typeof markProPortfoliosCampaignSheetShownResultSchema
>;
