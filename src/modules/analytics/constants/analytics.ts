import type { SamplerConfig } from "@racional/integrations/posthog";
import { PERFORMANCE_EVENTS } from "@/modules/analytics/events/performance.events";

export const ANALYTICS_PLATFORM = "web";

export const ANALYTICS_ENVIRONMENT = {
  DEVELOPMENT: "development",
  QA: "qa",
  PRODUCTION: "production",
} as const;

const QA_FIREBASE_PROJECT = "racional-app-dev-qa";

function resolveEnvironment() {
  if (import.meta.env.DEV) return ANALYTICS_ENVIRONMENT.DEVELOPMENT;
  if (import.meta.env.VITE_FIREBASE_PROJECT_ID === QA_FIREBASE_PROJECT) return ANALYTICS_ENVIRONMENT.QA;
  return ANALYTICS_ENVIRONMENT.PRODUCTION;
}

export const CURRENT_ENVIRONMENT = resolveEnvironment();

export const PERSON_SYNC_STORAGE_KEY = "posthog.person-sync.v1";

export const SAMPLING_CONFIG: SamplerConfig = {
  flagKey: "posthog-sampling-rate",
  defaultRate: 0.3,
  rotationPeriodDays: 30,
  newUserGraceDays: 90,
  storageKey: "posthog.sampling.v1",
  exemptEvents: [PERFORMANCE_EVENTS.HOME_LOAD.name, PERFORMANCE_EVENTS.LOGIN.name],
  unlockEvents: [],
};

export const POST_ONBOARDING_TRACKING = {
  START_SCREEN: "home",
  MAX_SCREENS: 6,
} as const;
