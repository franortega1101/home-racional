import {
  FIRST_INVESTMENT_EVENTS,
  type FirstInvestmentEntryPoint,
  type FirstInvestmentPath,
} from "@/modules/analytics/events/first-investment.events";
import { Funnel, isStep } from "@/modules/analytics/funnels/funnel";

const SELECTOR_SCREEN_NAME = "investment_selector";

type FirstInvestmentState = {
  step: "active";
  startedAt: number;
  path: FirstInvestmentPath | null;
  lastScreen: string;
};

interface StartParams {
  entryPoint: FirstInvestmentEntryPoint;
  hasDeposited: boolean | null;
  accountAgeDays: number | null;
}

export class FirstInvestmentFunnel extends Funnel<FirstInvestmentState> {
  start(params: StartParams): void {
    this.state = { step: "active", startedAt: Date.now(), path: null, lastScreen: SELECTOR_SCREEN_NAME };
    this.analytics.track(FIRST_INVESTMENT_EVENTS.STARTED, {
      entry_point: params.entryPoint,
      has_deposited: params.hasDeposited,
      account_age_days: params.accountAgeDays,
    });
  }

  isActive(): boolean {
    return isStep(this.state, "active");
  }

  selectPath(path: FirstInvestmentPath): void {
    if (isStep(this.state, "active")) this.state.path = path;
  }

  screen(screenName: string): void {
    if (isStep(this.state, "active")) this.state.lastScreen = screenName;
  }

  complete(): void {
    if (isStep(this.state, "active") && this.state.path) this.reset();
  }

  abandon(): void {
    if (!isStep(this.state, "active")) return;
    this.analytics.track(FIRST_INVESTMENT_EVENTS.ABANDONED, {
      path: this.state.path,
      last_screen: this.state.lastScreen,
      time_in_flow_ms: Date.now() - this.state.startedAt,
    });
    this.reset();
  }
}
