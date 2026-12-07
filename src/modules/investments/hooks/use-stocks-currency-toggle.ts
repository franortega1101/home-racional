import { useUpdatePreferences } from "@racional/api/account";
import { INVESTMENT_VIEW } from "@racional/api/investments";
import { Currency } from "@racional/ui";
import { track } from "@/modules/analytics";
import { useEffectiveInvestmentView } from "@/modules/investments/hooks/use-effective-investment-view";
import { canToggleStocksCurrency } from "@/modules/investments/utils/investment-views";

export function useStocksCurrencyToggle() {
  const { summary, effectiveView, summaryView } = useEffectiveInvestmentView();
  const update = useUpdatePreferences();

  const currency = summaryView === INVESTMENT_VIEW.TOTAL ? Currency.CLP : Currency.USD;

  return {
    visible: canToggleStocksCurrency(summary, effectiveView),
    currency,
    setCurrency: (next: Currency) => {
      if (next === currency) return;
      update.mutate(
        { keepHomeInCLP: next === Currency.CLP },
        {
          onSuccess: () =>
            track("stocks_currency_change_complete", {
              currency: next,
              entry_point: "home_stocks_card",
            }),
        },
      );
    },
  };
}
