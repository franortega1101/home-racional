export const PRO_PORTFOLIOS_CAMPAIGN_QUERY_KEY = ["pro-portfolios-campaign"] as const;

export const PRO_PORTFOLIOS_CAMPAIGN_PROMPT_QUERY_KEY = [
  ...PRO_PORTFOLIOS_CAMPAIGN_QUERY_KEY,
  "prompt",
] as const;

export const PRO_PORTFOLIOS_CAMPAIGN_VARIANT = {
  AMOUNT: "amount",
  PERCENTAGE: "percentage",
} as const;

export const PRO_PORTFOLIOS_CAMPAIGN_SHEET_ACTION = {
  LEGAL_AGREEMENTS: "legal_agreements",
  CLOSE: "close",
} as const;

export const PRO_PORTFOLIOS_CAMPAIGN_PROMPT = {
  MODAL: "modal",
  SHEET: "sheet",
} as const;

export const PRO_PORTFOLIOS_CAMPAIGN_SHEET_SHOWN_RETRIES = 2;
