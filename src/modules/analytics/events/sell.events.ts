import { event } from "./define-event";

export const SELL_TYPES = {
  STOCK: "stock",
  WALLET_USD: "wallet_usd",
  PORTFOLIO: "portfolio",
} as const;

export type SellType = (typeof SELL_TYPES)[keyof typeof SELL_TYPES];

export const SELL_SOURCES = {
  ASSET_DETAIL: "asset_detail",
  HOME_WALLET: "home_wallet",
  HOME_PORTFOLIO: "home_portfolio",
  PORTFOLIO_DETAIL: "portfolio_detail",
  MOVEMENTS: "movements",
  MOVEMENT_DETAIL: "movement_detail",
  AGENT_CHAT: "agent_chat",
  HEADER: "header",
} as const;

export type SellSource = (typeof SELL_SOURCES)[keyof typeof SELL_SOURCES];

export const SELL_CURRENCIES = {
  USD: "USD",
  CLP: "CLP",
} as const;

export type SellCurrency = (typeof SELL_CURRENCIES)[keyof typeof SELL_CURRENCIES];

export const SELL_BLOCK_REASONS = {
  PRIZE_RESTRICTION: "prize_restriction",
  MISSING_BANK_DATA: "missing_bank_data",
} as const;

export type SellBlockReason = (typeof SELL_BLOCK_REASONS)[keyof typeof SELL_BLOCK_REASONS];

type SellBase = { source: SellSource; sell_type: SellType };

type SellRetention = SellBase & {
  is_total_withdrawal: boolean;
  amount: number | null;
  currency: SellCurrency;
};

export const SELL_EVENTS = {
  BLOCKED: event<
    SellBase & { block_reason: SellBlockReason; amount: number | null; currency: SellCurrency | null }
  >()("sell_blocked"),
  RETENTION_MODAL_SHOWN: event<SellRetention>()("sell_retention_modal_shown"),
  RETENTION_MODAL_CONFIRMED: event<SellRetention & { time_on_sheet_ms: number | null }>()(
    "sell_retention_modal_confirmed",
  ),
  RETENTION_MODAL_DISMISSED: event<SellRetention & { time_on_sheet_ms: number | null }>()(
    "sell_retention_modal_dismissed",
  ),
} as const;
