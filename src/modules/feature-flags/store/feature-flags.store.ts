import { Store } from "@tanstack/store";
import { useSelector } from "@tanstack/react-store";
import { useHydrated } from "@tanstack/react-router";
import { auth } from "@racional/integrations/firebase";
import {
  isFlagsUser,
  startFlagsClient,
  type FlagMap,
  type VariantMap,
} from "@/modules/feature-flags/client/posthog-client";
import { FLAGS_RELOAD_TIMEOUT_MS } from "@/modules/feature-flags/flags";

const FLAGS_STATUS = {
  IDLE: "idle",
  READY: "ready",
} as const;

type FlagsStatus = (typeof FLAGS_STATUS)[keyof typeof FLAGS_STATUS];

interface FeatureFlagsState {
  status: FlagsStatus;
  flags: FlagMap;
  variants: VariantMap;
}

const EMPTY_STATE: FeatureFlagsState = { status: FLAGS_STATUS.IDLE, flags: {}, variants: {} };

const featureFlagsStore = new Store<FeatureFlagsState>(EMPTY_STATE);

export function awaitFlagsFor(email: string): void {
  if (isFlagsUser(email)) return;
  featureFlagsStore.setState(() => EMPTY_STATE);
}

if (typeof window !== "undefined") {
  startFlagsClient((flags, variants) =>
    featureFlagsStore.setState(() => ({ status: FLAGS_STATUS.READY, flags, variants })),
  );
  auth.onAuthStateChanged((user) => {
    if (user?.email) awaitFlagsFor(user.email);
    else featureFlagsStore.setState(() => EMPTY_STATE);
  });
}

export function readFlag(key: string): boolean {
  return Boolean(featureFlagsStore.state.flags[key]);
}

export function readVariant(key: string): string | undefined {
  return featureFlagsStore.state.variants[key];
}

export function areFlagsReadyFor(email: string): boolean {
  return featureFlagsStore.state.status === FLAGS_STATUS.READY && isFlagsUser(email);
}

export function subscribeFlags(listener: () => void): () => void {
  const subscription = featureFlagsStore.subscribe(listener);
  return () => subscription.unsubscribe();
}

export function whenFlagsLoaded(): Promise<void> {
  if (featureFlagsStore.state.status === FLAGS_STATUS.READY) return Promise.resolve();
  return new Promise((resolve) => {
    const finish = () => {
      window.clearTimeout(timer);
      subscription.unsubscribe();
      resolve();
    };
    const timer = window.setTimeout(finish, FLAGS_RELOAD_TIMEOUT_MS);
    const subscription = featureFlagsStore.subscribe(() => {
      if (featureFlagsStore.state.status === FLAGS_STATUS.READY) finish();
    });
  });
}

export function useFlagValue(key: string): boolean {
  const value = useSelector(featureFlagsStore, (state) => Boolean(state.flags[key]));
  return useHydrated() && value;
}

export function useVariantValue(key: string): string | undefined {
  const value = useSelector(featureFlagsStore, (state) => state.variants[key]);
  return useHydrated() ? value : undefined;
}
