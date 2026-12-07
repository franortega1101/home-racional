import { initPostHog, isPostHogInitialized, posthog } from "@racional/integrations/posthog";

export type FlagMap = Readonly<Record<string, boolean>>;

export type VariantMap = Readonly<Record<string, string>>;

function toFlagMap(flags: readonly string[]) {
  const next: Record<string, boolean> = {};
  for (const flag of flags) next[flag] = true;
  return next;
}

function isVariantName(value: string | boolean): value is string {
  return typeof value === "string";
}

function toVariantMap(variants: Readonly<Record<string, string | boolean>>) {
  const next: Record<string, string> = {};
  for (const [key, value] of Object.entries(variants)) {
    if (isVariantName(value)) next[key] = value;
  }
  return next;
}

export function startFlagsClient(onFlags: (flags: FlagMap, variants: VariantMap) => void): void {
  initPostHog();
  posthog.onFeatureFlags((flags, variants) => onFlags(toFlagMap(flags), toVariantMap(variants)));
}

export function isFlagsClientReady(): boolean {
  return isPostHogInitialized();
}

export function isFlagsUser(email: string): boolean {
  return posthog.get_distinct_id() === email;
}
