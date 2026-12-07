import { userSettingsFor } from "@/scenario/data";
import { useScenarioData } from "@/scenario/hooks";

export function useUserSettings() {
  return useScenarioData(userSettingsFor);
}

export function useIsPro() {
  return false;
}
