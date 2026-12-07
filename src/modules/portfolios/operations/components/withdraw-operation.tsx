import type { PortfolioDetail } from "@racional/api/portfolios";
import { usePortfolioAvailability } from "@racional/api/withdrawals";
import { SELL_SOURCES } from "@/modules/analytics";
import { WithdrawOperationForm } from "@/modules/withdraw/components/withdraw-operation-form";
import { OPERATIONS_COPY } from "@/modules/portfolios/operations/constants/operations";
import { useWithdrawOperation } from "@/modules/withdraw/hooks/use-withdraw-operation";
import { useWithdrawEntry } from "@/modules/withdraw/hooks/use-withdraw-entry";

interface WithdrawOperationProps {
  portfolio: PortfolioDetail;
}

export function WithdrawOperation({ portfolio }: WithdrawOperationProps) {
  const { data: availability } = usePortfolioAvailability(portfolio.id);
  const goToWithdraw = useWithdrawEntry();
  const operation = useWithdrawOperation(
    { portfolio, availability },
    {
      sellSource: SELL_SOURCES.PORTFOLIO_DETAIL,
      onContinue: (target) => void goToWithdraw(target),
    },
  );

  return <WithdrawOperationForm operation={operation} submitLabel={OPERATIONS_COPY.withdraw} />;
}
