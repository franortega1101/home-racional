// Prototipo: las imágenes de public/ de racional web se importan desde src/static.
import staticAsset0 from "@/static/pro-portfolios-campaign/savings-amount.webp";
import staticAsset1 from "@/static/pro-portfolios-campaign/savings-percentage.webp";
import type { ProPortfoliosCampaignVariant } from "@racional/api/pro-portfolios-campaign";

export const CAMPAIGN_APP_ROUTE = "/(subscription)/pro-portfolios-campaign";

export const CAMPAIGN_IMAGE: Record<ProPortfoliosCampaignVariant, string> = {
  amount: staticAsset0,
  percentage: staticAsset1,
};

export const CAMPAIGN_COPY = {
  close: "Cerrar",
} as const;
