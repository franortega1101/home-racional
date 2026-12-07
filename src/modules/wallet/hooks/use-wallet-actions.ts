import { useCatalogFrom } from "@/modules/catalog/hooks/use-catalog-navigation";
import { DEPOSIT_DESTINATION } from "@/modules/deposit/constants/deposit";
import { useDepositEntry } from "@/modules/deposit/hooks/use-deposit-entry";

export function useWalletActions() {
  const goToDeposit = useDepositEntry();
  const from = useCatalogFrom();
  return {
    goToDeposit: () => goToDeposit({ destination: DEPOSIT_DESTINATION.WALLET }),
    from,
  };
}
