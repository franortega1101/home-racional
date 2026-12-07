import { FirebaseAnalytics } from "@racional/integrations/firebase";
import { PostHogAnalytics, Sampler } from "@racional/integrations/posthog";
import type { EventName, TrackArgs } from "@/modules/analytics/catalog/events";
import { Analytics } from "@/modules/analytics/client/analytics";
import { ImpressionLog } from "@/modules/analytics/client/impression-log";
import {
  ANALYTICS_PLATFORM,
  CURRENT_ENVIRONMENT,
  PERSON_SYNC_STORAGE_KEY,
  SAMPLING_CONFIG,
} from "@/modules/analytics/constants/analytics";
import { ONBOARDING_PATH_PREFIX } from "@/modules/analytics/constants/routes";
import type { ScreenName } from "@/modules/analytics/constants/screen-names";
import { FirstInvestmentFunnel } from "@/modules/analytics/funnels/first-investment.funnel";
import { HomeLoadTracker } from "@/modules/analytics/funnels/home-load";
import { LoginTiming } from "@/modules/analytics/funnels/login-timing";
import { SellFunnel } from "@/modules/analytics/funnels/sell.funnel";
import { PostOnboardingScreens } from "@/modules/analytics/listeners/screen-views.listener";
import { buildPersonProperties } from "@/modules/analytics/utils/person-properties";

const posthog = new PostHogAnalytics(new Sampler(SAMPLING_CONFIG), PERSON_SYNC_STORAGE_KEY);

const firebase = new FirebaseAnalytics({ send_page_view: false });

export const analytics = new Analytics(posthog, firebase, {
  environment: CURRENT_ENVIRONMENT,
  platform: ANALYTICS_PLATFORM,
  buildPerson: buildPersonProperties,
  isOnboardingPath: (pathname) => pathname.startsWith(ONBOARDING_PATH_PREFIX),
});

export const funnels = {
  sell: new SellFunnel(analytics),
  firstInvestment: new FirstInvestmentFunnel(analytics),
  login: new LoginTiming(analytics),
  homeLoad: new HomeLoadTracker(analytics),
} as const;

export const postOnboardingScreens = new PostOnboardingScreens(analytics);

export const impressions = new ImpressionLog(analytics);

let resolveIdentified = () => {};

const identified = new Promise<void>((resolve) => {
  resolveIdentified = resolve;
});

export function track<N extends EventName>(name: N, ...args: TrackArgs<N>): void {
  void identified.then(() => analytics.logEvent(name, ...args));
}

export function markIdentified(): void {
  resolveIdentified();
}

export function trackPageView(screen: ScreenName): void {
  void identified.then(() => {
    if (!analytics.pageView(screen)) return;
    funnels.firstInvestment.screen(screen);
    postOnboardingScreens.screen(screen);
  });
}
