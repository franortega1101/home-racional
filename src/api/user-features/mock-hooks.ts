import { userFeaturesFor } from "@/scenario/data";
import { mockMutation, useScenarioData } from "@/scenario/hooks";

export function useUserFeatures() {
  return useScenarioData(userFeaturesFor);
}

export function useUpdateFpsl() {
  return mockMutation();
}
