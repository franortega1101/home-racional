import {
  PERFORMANCE_EVENTS,
  type LoginMethod,
  type LoginOutcome,
} from "@/modules/analytics/events/performance.events";
import { Funnel, isStep } from "@/modules/analytics/funnels/funnel";

type LoginState = {
  step: "timing";
  method: LoginMethod;
  startedAt: number;
  primaryAuthMs: number | null;
};

export class LoginTiming extends Funnel<LoginState> {
  start(method: LoginMethod): void {
    this.state = { step: "timing", method, startedAt: performance.now(), primaryAuthMs: null };
  }

  primaryAuthDone(): void {
    if (!isStep(this.state, "timing")) return;
    this.state.primaryAuthMs = Math.round(performance.now() - this.state.startedAt);
  }

  finish(outcome: LoginOutcome, failureStage: string | null = null): void {
    if (!isStep(this.state, "timing")) return;
    this.analytics.track(PERFORMANCE_EVENTS.LOGIN, {
      method: this.state.method,
      outcome,
      primary_auth_ms: this.state.primaryAuthMs,
      enforce_device_ms: null,
      total_ms: Math.round(performance.now() - this.state.startedAt),
      failure_stage: failureStage,
    });
    this.reset();
  }
}
