import { usePortfolios } from "@racional/api/portfolios";
import { DEPOSIT_SOURCES } from "@/modules/analytics";
import { DEPOSIT_DESTINATION } from "@/modules/deposit/constants/deposit";
import { useDepositEntry } from "@/modules/deposit/hooks/use-deposit-entry";

export function usePortfoliosDepositEntry(): (() => void) | null {
  const { data } = usePortfolios();
  const goToDeposit = useDepositEntry(DEPOSIT_SOURCES.HOME_PORTFOLIOS);
  const { portfolios } = data;

  if (portfolios.length === 0) return null;

  return () => void goToDeposit({ destination: DEPOSIT_DESTINATION.PORTFOLIO });
}
