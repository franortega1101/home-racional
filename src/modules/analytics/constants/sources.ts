export const BUY_SOURCES = {
  HOME_WALLET: "home_wallet",
  HOME_WALLET_HOME: "home_wallet_home",
  HOME_STOCKS_INFO: "home_stocks_info",
  ASSET_DETAIL: "asset_detail",
  ASSET_RANKING: "asset_ranking",
  FIRST_INVESTMENT: "first_investment",
} as const;

export const DEPOSIT_SOURCES = {
  HOME_WALLET: "home_wallet",
  HOME_WALLET_HOME: "home_wallet_home",
  HOME_PORTFOLIOS: "home_portfolios",
  PORTFOLIO_DETAIL: "portfolio_detail",
  PORTFOLIO_CREATED: "portfolio_created",
  PORTFOLIO_GOAL_SHEET: "portfolio_goal_sheet",
  MOVEMENTS: "movements",
  STOCK_PURCHASE: "stock_purchase",
  ALERT_BANNER: "alert_banner",
  DISTRIBUTION_DETAIL: "distribution_detail",
  FIRST_INVESTMENT: "first_investment",
  HEADER: "header",
} as const;

export type DepositSource = (typeof DEPOSIT_SOURCES)[keyof typeof DEPOSIT_SOURCES];

export const IPO_LEAD = {
  TYPE: "ipo_reminder",
  SOURCES: {
    PANEL: "ipo_panel",
    STICKY: "ipo_sticky",
  },
} as const;

export type IpoLeadSource = (typeof IPO_LEAD.SOURCES)[keyof typeof IPO_LEAD.SOURCES];
