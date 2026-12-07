import type { Analytics } from "@/modules/analytics/client/analytics";
import type { Resettable } from "@/modules/analytics/client/resettable";
import { PERFORMANCE_EVENTS } from "@/modules/analytics/events/performance.events";

const FRESH_USER_MS = 24 * 60 * 60 * 1000;

interface HomeRenderedParams {
  uid: string;
  creationTime: string | undefined;
  hasDeposited: boolean;
  navigationStartMs: number;
}

export class HomeLoadTracker implements Resettable {
  private trackedForUser: string | null = null;

  constructor(private readonly analytics: Analytics) {
    analytics.register(this);
  }

  rendered(params: HomeRenderedParams): void {
    if (this.trackedForUser === params.uid) return;
    this.trackedForUser = params.uid;
    const createdAt = params.creationTime ? Date.parse(params.creationTime) : null;
    this.analytics.track(PERFORMANCE_EVENTS.HOME_LOAD, {
      splash_to_mount_ms: null,
      token_ms: null,
      core_data_ms: null,
      profile_ms: null,
      positions_ms: null,
      wallet_ms: null,
      investment_summary_ms: null,
      user_status_ms: null,
      tti_ms: Math.round(performance.now() - params.navigationStartMs),
      has_deposited: params.hasDeposited,
      core_failures: 0,
      is_fresh_user: createdAt !== null && Date.now() - createdAt < FRESH_USER_MS,
    });
  }

  reset(): void {
    this.trackedForUser = null;
  }
}
