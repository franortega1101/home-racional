import { walletFor } from "@/scenario/data";
import { useScenarioData } from "@/scenario/hooks";

export function useWalletSummary() {
  return useScenarioData(walletFor);
}
