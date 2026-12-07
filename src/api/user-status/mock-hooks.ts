import { userStatusFor } from "@/scenario/data";
import { useLoadGate, useScenarioData } from "@/scenario/hooks";

export function useUserStatus() {
  useLoadGate();
  return useScenarioData(userStatusFor);
}
