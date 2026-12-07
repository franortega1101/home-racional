import { z } from "zod";
import {
  PRO_PORTFOLIOS_CAMPAIGN_SHEET_ACTION,
  PRO_PORTFOLIOS_CAMPAIGN_VARIANT,
} from "../pro-portfolios-campaign-constants";

export const proPortfoliosCampaignModalSchema = z.object({
  variant: z.enum(PRO_PORTFOLIOS_CAMPAIGN_VARIANT),
  title: z.string(),
  description: z.string(),
  actionLabel: z.string(),
});

export const proPortfoliosCampaignSheetSchema = z.object({
  variant: z.enum(PRO_PORTFOLIOS_CAMPAIGN_VARIANT),
  headline: z.string(),
  subtitle: z.string(),
  description: z.string(),
  actionLabel: z.string(),
  action: z.enum(PRO_PORTFOLIOS_CAMPAIGN_SHEET_ACTION),
});

export const proPortfoliosCampaignSchema = z.object({
  shouldPrompt: z.boolean(),
  modal: proPortfoliosCampaignModalSchema.nullable(),
  sheet: proPortfoliosCampaignSheetSchema.nullable().catch(null),
});

export const dismissProPortfoliosCampaignModalResultSchema = z.object({
  dismissedAt: z.string(),
});

export const markProPortfoliosCampaignSheetShownResultSchema = z.object({
  shownAt: z.string(),
});
