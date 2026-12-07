import { isPostHogInitialized, posthog } from "@racional/integrations/posthog";
import type { Analytics } from "@/modules/analytics/client/analytics";
import type { Resettable } from "@/modules/analytics/client/resettable";
import { POST_ONBOARDING_TRACKING } from "@/modules/analytics/constants/analytics";
import { SCREEN_BY_ROUTE } from "@/modules/analytics/constants/route-screens";
import type { ScreenName } from "@/modules/analytics/constants/screen-names";

const POST_ONBOARDING_STATE = {
  IDLE: "idle",
  ARMED: "armed",
  TRACKING: "tracking",
  DONE: "done",
} as const;

type PostOnboardingState = (typeof POST_ONBOARDING_STATE)[keyof typeof POST_ONBOARDING_STATE];

export class PostOnboardingScreens implements Resettable {
  private state: PostOnboardingState = POST_ONBOARDING_STATE.IDLE;
  private screensLeft = 0;

  constructor(analytics: Analytics) {
    analytics.register(this);
  }

  arm(): void {
    if (this.state === POST_ONBOARDING_STATE.IDLE) this.state = POST_ONBOARDING_STATE.ARMED;
  }

  screen(screenName: string): void {
    if (this.state === POST_ONBOARDING_STATE.ARMED) {
      if (screenName !== POST_ONBOARDING_TRACKING.START_SCREEN) return;
      this.state = POST_ONBOARDING_STATE.TRACKING;
      this.screensLeft = POST_ONBOARDING_TRACKING.MAX_SCREENS;
    }
    if (this.state !== POST_ONBOARDING_STATE.TRACKING) return;
    if (isPostHogInitialized()) posthog.capture("$screen", { $screen_name: screenName });
    this.screensLeft -= 1;
    if (this.screensLeft <= 0) this.state = POST_ONBOARDING_STATE.DONE;
  }

  reset(): void {
    this.state = POST_ONBOARDING_STATE.IDLE;
  }
}

export function listenScreenViews(trackPageView: (screen: ScreenName) => void) {
  return (route: string) => {
    const screen = SCREEN_BY_ROUTE.get(route);
    if (screen) trackPageView(screen);
  };
}
