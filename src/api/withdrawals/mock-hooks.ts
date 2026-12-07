import { withdrawalErrorFor } from "@/scenario/data";
import { mockMutation, useScenarioData } from "@/scenario/hooks";

export function useWithdrawalErrorStatus() {
  return useScenarioData(withdrawalErrorFor);
}

export function useDismissWithdrawalError() {
  return mockMutation();
}

export function usePortfolioAvailability(_portfolioId: string) {
  return {
    data: {
      availableForWithdrawal: 0,
      availableForWithdrawalFormatted: "$0",
      availableCashExcess: 0,
      availableCashExcessFormatted: "$0",
      perAsset: [],
    },
  };
}
