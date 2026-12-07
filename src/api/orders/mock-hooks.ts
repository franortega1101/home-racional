import type { CancelOrderOutcome } from "./domain/types";
import { mockMutation } from "@/scenario/hooks";

export function useCancelOrder() {
  return {
    ...mockMutation(),
    data: undefined as CancelOrderOutcome | undefined,
    mutateAsync: (_id?: unknown): Promise<CancelOrderOutcome> => Promise.resolve(undefined as unknown as CancelOrderOutcome),
  };
}
