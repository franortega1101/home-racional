import { event } from "./define-event";

export const STOCKS_ACCOUNT_EVENTS = {
  VIEWED_FROM_WALLET: event()("stocks_account_viewed_from_wallet"),
  MARGIN_IN_PROGRESS_HELP_OPENED: event()("stocks_account_margin_in_progress_help_opened"),
} as const;
