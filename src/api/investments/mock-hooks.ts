import { investmentSummaryFor } from "@/scenario/data";
import { useLoadGate, useScenarioData } from "@/scenario/hooks";

export function useInvestmentSummary() {
  useLoadGate();
  return useScenarioData(investmentSummaryFor);
}
