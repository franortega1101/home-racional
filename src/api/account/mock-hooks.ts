import { accountFor } from "@/scenario/data";
import { mockMutation, useScenarioData } from "@/scenario/hooks";

export function useAccount() {
  return useScenarioData(accountFor);
}

export function useUpdatePreferences() {
  return mockMutation();
}
