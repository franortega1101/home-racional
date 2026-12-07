export const SELL_OPTION = {
  ALL_ASSETS: "ALL_ASSETS",
  ONE_ASSET: "ONE_ASSET",
  CASH_EXCESS: "CASH_EXCESS",
} as const;

export type SellOption = (typeof SELL_OPTION)[keyof typeof SELL_OPTION];

export const SELL_OPTION_VALUES = [
  SELL_OPTION.ALL_ASSETS,
  SELL_OPTION.ONE_ASSET,
  SELL_OPTION.CASH_EXCESS,
] as const;

export const TRANSFER_KIND = {
  PORTFOLIO_TO_PORTFOLIO: "portfolioToPortfolio",
  PORTFOLIO_TO_STOCKS: "portfolioToStocks",
  STOCKS_TO_PORTFOLIO: "stocksToPortfolio",
} as const;

export type TransferKind = (typeof TRANSFER_KIND)[keyof typeof TRANSFER_KIND];

export const MIN_TRANSFER_CLP = 5000;

export const MIN_TRANSFER_USD = 5;

export const TRANSFERS_QUERY_KEY = ["transfers"] as const;

export const transferPreviewQueryKey = (input: unknown) =>
  [...TRANSFERS_QUERY_KEY, "preview", input] as const;

export const TRANSFER_PREVIEW_STALE_TIME_MS = 30_000;
