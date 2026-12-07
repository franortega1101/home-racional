import { INVESTMENT_VIEW } from "@racional/api/investments";
import { useUserStatus } from "@racional/api/user-status";
import { Currency, formatCurrency } from "@racional/ui";
import { MASKED_AMOUNT } from "@/modules/balance-visibility/constants/balance-visibility.constants";
import { useBalanceHidden } from "@/modules/balance-visibility/store/balance-visibility.store";
import { INVESTMENT_PERIOD } from "@/modules/investments/constants/investment-periods";
import { SUMMARY_OVERVIEW_COPY } from "@/modules/investments/constants/summary-overview";
import { useEffectiveInvestmentView } from "@/modules/investments/hooks/use-effective-investment-view";
import { signedAmount } from "@/modules/investments/utils/signed-amount";
import { SummaryOverviewRow } from "./summary-overview-row";

export function SummaryOverviewContent() {
  const { summary, hasStocksMoney, hasPortfoliosMoney } = useEffectiveInvestmentView();
  const hidden = useBalanceHidden();
  const { data: status } = useUserStatus();
  const showsStocks = summary.views.stocks !== null || status.drivewealthAccess !== false;

  const bothProducts = hasStocksMoney && hasPortfoliosMoney;
  const singleView =
    summary.views[hasPortfoliosMoney ? INVESTMENT_VIEW.PORTFOLIOS : INVESTMENT_VIEW.STOCKS];
  const totalView = bothProducts ? summary.views.total : (summary.views.total ?? singleView);
  const gainView = bothProducts ? summary.views.total : singleView;
  const totalGain = gainView?.totals.performance?.[INVESTMENT_PERIOD.ALL_TIME];

  const mask = (value: string) => (hidden ? MASKED_AMOUNT : value);

  return (
    <div className="flex flex-col pt-3">
      {totalView ? (
        <SummaryOverviewRow
          label={SUMMARY_OVERVIEW_COPY.total}
          value={mask(totalView.totals.totalAmountFormatted)}
        />
      ) : null}
      {showsStocks ? (
        <SummaryOverviewRow
          label={SUMMARY_OVERVIEW_COPY.stocks}
          value={mask(
            summary.views.stocks?.totals.totalAmountFormatted ?? formatCurrency(0, Currency.USD),
          )}
        />
      ) : null}
      <SummaryOverviewRow
        label={SUMMARY_OVERVIEW_COPY.portfolios}
        value={mask(
          summary.views.portfolios?.totals.totalAmountFormatted ?? formatCurrency(0, Currency.CLP),
        )}
      />
      {totalGain ? (
        <SummaryOverviewRow
          label={SUMMARY_OVERVIEW_COPY.totalGain}
          value={mask(signedAmount(totalGain.amount, totalGain.amountFormatted))}
          tone={totalGain.amount >= 0 ? "positiveMuted" : "negative"}
        />
      ) : null}
    </div>
  );
}
