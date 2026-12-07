import { useMemo } from "react";
import { useAccount } from "@racional/api/account";
import { useInvestmentSummary } from "@racional/api/investments";
import { usePortfolios } from "@racional/api/portfolios";
import { useInvestmentView } from "@/modules/investments/store/investment-view.store";
import { resolveInvestmentViews } from "@/modules/investments/utils/investment-views";

export function useEffectiveInvestmentView() {
  const { data: summary } = useInvestmentSummary();
  const { data: portfolios } = usePortfolios();
  const { data: account } = useAccount();
  const selectedView = useInvestmentView();
  const hasPortfolios = portfolios.portfolios.length > 0;
  const keepHomeInCLP = account.preferences?.keepHomeInCLP === true;

  return useMemo(
    () => ({
      summary,
      ...resolveInvestmentViews(summary, selectedView, { hasPortfolios, keepHomeInCLP }),
    }),
    [summary, selectedView, hasPortfolios, keepHomeInCLP],
  );
}
