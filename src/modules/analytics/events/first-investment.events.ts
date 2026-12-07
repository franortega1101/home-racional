import { event } from "./define-event";

export const FIRST_INVESTMENT_PATH = {
  STOCK: "stock",
  WALLET: "wallet",
  PORTFOLIO: "portfolio",
} as const;

export type FirstInvestmentPath = (typeof FIRST_INVESTMENT_PATH)[keyof typeof FIRST_INVESTMENT_PATH];

export const FIRST_INVESTMENT_ENTRY_POINT = {
  HOME: "home",
  MOVEMENTS: "movements",
} as const;

export type FirstInvestmentEntryPoint =
  (typeof FIRST_INVESTMENT_ENTRY_POINT)[keyof typeof FIRST_INVESTMENT_ENTRY_POINT];

export const FIRST_INVESTMENT_EVENTS = {
  STARTED: event<{
    entry_point: FirstInvestmentEntryPoint;
    has_deposited: boolean | null;
    account_age_days: number | null;
  }>()("first_investment_started"),
  GOAL_CONTINUED: event<{ goal_amount: number | null; skipped: boolean }>()(
    "first_investment_goal_continued",
  ),
  SIMULATION_CONTINUED: event<{ initial_amount: number; monthly_amount: number | null; years: number }>()(
    "first_investment_simulation_continued",
  ),
  ABANDONED: event<{ path: FirstInvestmentPath | null; last_screen: string; time_in_flow_ms: number }>()(
    "first_investment_abandoned",
  ),
} as const;
