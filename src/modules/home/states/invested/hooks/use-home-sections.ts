import { usePendingMovements } from "@racional/api/movements";
import { useUserStatus } from "@racional/api/user-status";
import { useEffectiveInvestmentView } from "@/modules/investments/hooks/use-effective-investment-view";
import { homeSectionsFor, type HomeSections } from "@/modules/home/states/invested/utils/home-sections";

export function useHomeSections(): HomeSections {
  const { hasStocksMoney, hasPortfoliosMoney } = useEffectiveInvestmentView();
  const { data: status } = useUserStatus();
  const { data: pending } = usePendingMovements();

  return homeSectionsFor({
    stocksBlocked: status.drivewealthAccess === false,
    hasStocksMoney,
    hasPortfoliosMoney,
    hasPendingMovements: pending.length > 0,
  });
}
