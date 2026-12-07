import { isFlagsClientReady } from "@/modules/feature-flags/client/posthog-client";
import { FLAG_SCOPE, type FlagDefinition } from "@/modules/feature-flags/flags";
import {
  areFlagsReadyFor,
  awaitFlagsFor,
  readFlag,
  readVariant,
  useFlagValue,
  useVariantValue,
  whenFlagsLoaded,
} from "@/modules/feature-flags/store/feature-flags.store";

type UserFlagDefinition = FlagDefinition & { scope: typeof FLAG_SCOPE.USER };

async function evaluateKey(key: string, email?: string): Promise<boolean> {
  if (!isFlagsClientReady()) return true;
  if (email) awaitFlagsFor(email);
  await whenFlagsLoaded();
  return readFlag(key);
}

export function createUserFlag(definition: UserFlagDefinition) {
  return {
    key: definition.key,
    useIsEnabled: () => useFlagValue(definition.key),
    evaluate: (email: string) => evaluateKey(definition.key, email),
  };
}

export function createUserVariantFlag<Variant extends string>(
  definition: UserFlagDefinition,
  variants: readonly Variant[],
  fallback: Variant,
) {
  const toVariant = (value: string | undefined): Variant =>
    variants.find((variant) => variant === value) ?? fallback;

  return {
    key: definition.key,
    useVariant: () => toVariant(useVariantValue(definition.key)),
    current: (email: string): Variant | undefined =>
      areFlagsReadyFor(email) ? toVariant(readVariant(definition.key)) : undefined,
    evaluate: async (email: string): Promise<Variant> => {
      if (!isFlagsClientReady()) return fallback;
      awaitFlagsFor(email);
      await whenFlagsLoaded();
      return toVariant(readVariant(definition.key));
    },
  };
}
