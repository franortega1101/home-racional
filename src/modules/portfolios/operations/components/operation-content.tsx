import type { PortfolioDetail } from "@racional/api/portfolios";
import { QueryBoundary } from "@/lib/query-boundary";
import { hasFunds } from "@/modules/portfolios/detail/utils/has-funds";
import {
  PORTFOLIO_OPERATION,
  type PortfolioOperation,
} from "@/modules/portfolios/operations/constants/operations";
import { FlowLoadError } from "@/modules/portfolios/components/flow-load-error/flow-load-error";
import { WithdrawStepSkeleton } from "@/modules/withdraw/components/withdraw-step-skeleton";
import { DepositOperation } from "@/modules/portfolios/operations/components/deposit-operation";
import { OperationLocked } from "@/modules/portfolios/operations/components/operation-locked";
import { TransferOperation } from "@/modules/portfolios/operations/components/transfer-operation";
import { WithdrawOperation } from "@/modules/portfolios/operations/components/withdraw-operation";

interface OperationContentProps {
  portfolio: PortfolioDetail;
  operation: PortfolioOperation;
}

export function OperationContent({ portfolio, operation }: OperationContentProps) {
  if (operation === PORTFOLIO_OPERATION.DEPOSIT) return <DepositOperation portfolioId={portfolio.id} />;
  if (!hasFunds(portfolio)) return <OperationLocked operation={operation} />;

  return (
    <QueryBoundary key={operation} fallback={<WithdrawStepSkeleton />} errorFallback={FlowLoadError}>
      {operation === PORTFOLIO_OPERATION.WITHDRAW ? (
        <WithdrawOperation portfolio={portfolio} />
      ) : (
        <TransferOperation portfolio={portfolio} />
      )}
    </QueryBoundary>
  );
}
