// Reemplazo de @racional/integrations/posthog: sin PostHog en el prototipo.
export type JsonType = string | number | boolean | null | { [key: string]: JsonType } | JsonType[];
export type CaptureProperties = Record<string, JsonType | undefined>;

export interface SamplerConfig {
  flagKey: string;
  defaultRate: number;
  rotationPeriodDays: number;
  newUserGraceDays: number;
  storageKey: string;
  exemptEvents: readonly string[];
  unlockEvents: readonly string[];
}

export interface PostHogPerson {
  distinctId: string;
  properties: CaptureProperties;
  setOnce: CaptureProperties;
  createdAt: number;
  isOnboarding: boolean;
}

export class Sampler {
  constructor(_config: SamplerConfig) {}
  setContext(_context: unknown): void {}
  isSampledIn(_eventName: string): boolean {
    return false;
  }
}

export class PostHogAnalytics {
  constructor(_sampler: Sampler, _storageKey: string) {}
  capture(_event: string, _properties: CaptureProperties): void {}
  captureException(_error: unknown, _properties: CaptureProperties): void {}
  register(_properties: CaptureProperties): void {}
  flag(_key: string): JsonType | undefined {
    return undefined;
  }
  identify(_person: PostHogPerson): void {}
  reset(): void {}
}

export const posthog = {
  capture(_event: string, _properties?: CaptureProperties): void {},
  onFeatureFlags(_listener: (flags: string[], variants: Record<string, string | boolean>) => void): void {},
  get_distinct_id(): string {
    return "";
  },
};

export function initPostHog(): void {}

export function isPostHogInitialized(): boolean {
  return false;
}
