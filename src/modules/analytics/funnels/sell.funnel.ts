import {
  SELL_CURRENCIES,
  SELL_EVENTS,
  SELL_SOURCES,
  SELL_TYPES,
  type SellBlockReason,
  type SellCurrency,
  type SellSource,
  type SellType,
} from "@/modules/analytics/events/sell.events";
import { Funnel, isStep } from "@/modules/analytics/funnels/funnel";

type SellState = {
  step: "active";
  sellType: SellType;
  source: SellSource;
  currency: SellCurrency;
  amount: number | null;
  retentionShownAt: number | null;
};

interface StartParams {
  sellType: SellType;
  source: SellSource;
}

const SOURCE_BY_PATH_PREFIX: readonly [string, SellSource][] = [
  ["/home", SELL_SOURCES.HOME_PORTFOLIO],
  ["/wallet", SELL_SOURCES.HOME_WALLET],
  ["/movements/", SELL_SOURCES.MOVEMENT_DETAIL],
  ["/movements", SELL_SOURCES.MOVEMENTS],
  ["/portfolios/", SELL_SOURCES.PORTFOLIO_DETAIL],
  ["/mind", SELL_SOURCES.AGENT_CHAT],
];

function sellSourceForPath(href: string | undefined): SellSource {
  const match = href ? SOURCE_BY_PATH_PREFIX.find(([prefix]) => href.startsWith(prefix)) : null;
  return match ? match[1] : SELL_SOURCES.HOME_WALLET;
}

export function sellSourceFor(entry: string | null | undefined, from: string | undefined): SellSource {
  return entry === SELL_SOURCES.HEADER ? SELL_SOURCES.HEADER : sellSourceForPath(from);
}

const roundAmount = (value: number | null) => (value === null ? null : Math.round(value * 100) / 100);

export class SellFunnel extends Funnel<SellState> {
  start(params: StartParams): void {
    if (isStep(this.state, "active") && this.state.sellType === params.sellType) return;
    this.state = {
      step: "active",
      sellType: params.sellType,
      source: params.source,
      currency: params.sellType === SELL_TYPES.PORTFOLIO ? SELL_CURRENCIES.CLP : SELL_CURRENCIES.USD,
      amount: null,
      retentionShownAt: null,
    };
  }

  amountEntered(amount: number): void {
    if (isStep(this.state, "active")) this.state.amount = amount;
  }

  blocked(reason: SellBlockReason): void {
    if (isStep(this.state, "idle")) return;
    this.analytics.track(SELL_EVENTS.BLOCKED, {
      source: this.state.source,
      sell_type: this.state.sellType,
      block_reason: reason,
      amount: roundAmount(this.state.amount),
      currency: this.state.currency,
    });
  }

  retentionShown(isTotalWithdrawal: boolean): void {
    if (isStep(this.state, "idle")) return;
    this.state.retentionShownAt = Date.now();
    this.analytics.track(SELL_EVENTS.RETENTION_MODAL_SHOWN, this.retentionProps(isTotalWithdrawal));
  }

  retentionConfirmed(isTotalWithdrawal: boolean): void {
    if (isStep(this.state, "idle")) return;
    this.analytics.track(SELL_EVENTS.RETENTION_MODAL_CONFIRMED, {
      ...this.retentionProps(isTotalWithdrawal),
      time_on_sheet_ms: this.timeOnRetention(),
    });
    this.state.retentionShownAt = null;
  }

  retentionDismissed(isTotalWithdrawal: boolean): void {
    if (isStep(this.state, "idle")) return;
    this.analytics.track(SELL_EVENTS.RETENTION_MODAL_DISMISSED, {
      ...this.retentionProps(isTotalWithdrawal),
      time_on_sheet_ms: this.timeOnRetention(),
    });
    this.state.retentionShownAt = null;
  }

  private retentionProps(isTotalWithdrawal: boolean) {
    const ctx = isStep(this.state, "idle") ? null : this.state;
    return {
      source: ctx?.source ?? SELL_SOURCES.HOME_WALLET,
      sell_type: ctx?.sellType ?? SELL_TYPES.WALLET_USD,
      is_total_withdrawal: isTotalWithdrawal,
      amount: roundAmount(ctx?.amount ?? null),
      currency: ctx?.currency ?? SELL_CURRENCIES.USD,
    };
  }

  private timeOnRetention(): number | null {
    const shownAt = isStep(this.state, "idle") ? null : this.state.retentionShownAt;
    return shownAt === null ? null : Date.now() - shownAt;
  }
}
