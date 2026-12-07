import { INVESTMENT_VIEW } from "@racional/api/investments";
import { useUserSettings } from "@racional/api/user";
import { useEffectiveInvestmentView } from "@/modules/investments/hooks/use-effective-investment-view";
import { shouldShowPortfoliosFirst } from "@/modules/home/states/invested/utils/should-show-portfolios-first";

export function usePortfoliosFirst(): boolean {
  const { summary, effectiveView } = useEffectiveInvestmentView();
  const { data: settings } = useUserSettings();

  if (effectiveView === INVESTMENT_VIEW.PORTFOLIOS) return true;
  if (effectiveView === INVESTMENT_VIEW.STOCKS) return false;

  return shouldShowPortfoliosFirst({
    homeProductOrder: settings?.homeProductOrder,
    stocksAmountCLP: summary.views.stocks?.totals.totalAmountCLP ?? 0,
    portfoliosAmountCLP: summary.views.portfolios?.totals.totalAmount ?? 0,
  });
}
