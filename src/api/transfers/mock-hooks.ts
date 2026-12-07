import { mockMutation } from "@/scenario/hooks";

export function useEnsureLowRiskPortfolio() {
  return {
    ...mockMutation(),
    mutateAsync: (_input?: unknown): Promise<{ ok: boolean }> => Promise.resolve({ ok: true }),
  };
}
