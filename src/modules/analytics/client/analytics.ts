import type { User } from "firebase/auth";
import type { FirebaseAnalytics, GaParams } from "@racional/integrations/firebase";
import type { CaptureProperties, PostHogAnalytics } from "@racional/integrations/posthog";
import type {
  EventName,
  EventParamsOf,
  TrackArgs as CatalogTrackArgs,
} from "@/modules/analytics/catalog/events";
import {
  USER_PROPERTY_NAMES,
  type UserPropertyName,
  type UserPropertyValue,
} from "@/modules/analytics/catalog/user-properties";
import type { Resettable } from "@/modules/analytics/client/resettable";
import type { ScreenName } from "@/modules/analytics/constants/screen-names";
import type { EventDef, EventProps, NoProps, TrackArgs } from "@/modules/analytics/events/define-event";
import { currentPageLocation } from "@/modules/analytics/utils/page-location";

interface AnalyticsSettings {
  environment: string;
  platform: string;
  buildPerson: (user: User) => CaptureProperties;
  isOnboardingPath: (pathname: string) => boolean;
}

interface PageContext {
  page_title: ScreenName;
  page_location: string;
}

type GaValue = GaParams[string];

function isGaValue(value: GaValue | undefined): value is GaValue {
  return value !== undefined;
}

function toGaParams<N extends EventName>(params: EventParamsOf<N> | undefined): GaParams {
  const ga: GaParams = {};
  if (!params) return ga;
  for (const [key, value] of Object.entries(params)) {
    if (isGaValue(value)) ga[key] = value;
  }
  return ga;
}

export class Analytics {
  private readonly resettables = new Set<Resettable>();
  private page: PageContext | null = null;
  private readonly userProperties = new Map<UserPropertyName, string>();

  constructor(
    private readonly posthog: PostHogAnalytics,
    private readonly ga: FirebaseAnalytics,
    private readonly settings: AnalyticsSettings,
  ) {}

  start(): void {
    this.posthog.register({
      environment: this.settings.environment,
      platform: this.settings.platform,
    });
  }

  track<P extends EventProps | NoProps>(event: EventDef<P>, ...args: TrackArgs<P>): void {
    const properties: CaptureProperties = { ...args[0], environment: this.settings.environment };
    this.posthog.capture(event.name, properties);
  }

  logEvent<N extends EventName>(name: N, ...[params]: CatalogTrackArgs<N>): void {
    this.ga.logEvent(name, { ...this.pageParams(), ...toGaParams(params) });
  }

  pageView(screen: ScreenName): boolean {
    const page = { page_title: screen, page_location: currentPageLocation() };
    if (this.page?.page_title === page.page_title && this.page.page_location === page.page_location) {
      return false;
    }
    this.page = page;
    this.logEvent("page_view", page);
    const defaults = this.pageParams();
    window.setTimeout(() => this.ga.setDefaults(defaults), 0);
    return true;
  }

  setUserProperty<N extends UserPropertyName>(name: N, value: UserPropertyValue<N>): void {
    if (this.userProperties.get(name) === value) return;
    this.userProperties.set(name, value);
    this.ga.setUserProperties({ [name]: value });
  }

  exception(error: Error, properties: CaptureProperties = {}): void {
    this.posthog.captureException(error, { ...properties, environment: this.settings.environment });
  }

  identify(user: User): void {
    if (!user.email) return;
    const creationTime = user.metadata.creationTime ?? null;
    this.posthog.identify({
      distinctId: user.email,
      properties: this.settings.buildPerson(user),
      setOnce: { first_seen_platform: this.settings.platform, signup_date: creationTime },
      createdAt: creationTime ? Date.parse(creationTime) : Date.now(),
      isOnboarding: this.settings.isOnboardingPath(window.location.pathname),
    });
    this.ga.setUserId(user.uid);
  }

  reset(): void {
    this.posthog.reset();
    this.ga.setUserId(null);
    this.clearUserProperties();
    this.start();
    for (const resettable of this.resettables) resettable.reset();
  }

  register(resettable: Resettable): void {
    this.resettables.add(resettable);
  }

  private clearUserProperties(): void {
    this.userProperties.clear();
    this.ga.setUserProperties(Object.fromEntries(USER_PROPERTY_NAMES.map((name) => [name, null])));
  }

  private pageParams(): GaParams {
    return this.page ? { page_title: this.page.page_title, page_location: this.page.page_location } : {};
  }
}
