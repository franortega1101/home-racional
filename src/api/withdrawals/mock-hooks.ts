import { withdrawalErrorFor } from "@/scenario/data";
import { mockMutation, useScenarioData } from "@/scenario/hooks";

export function useWithdrawalErrorStatus() {
  return useScenarioData(withdrawalErrorFor);
}

export function useDismissWithdrawalError() {
  return mockMutation();
}
