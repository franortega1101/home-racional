import type { PortfolioDetail } from "@racional/api/portfolios";
import { usePortfolioAvailability } from "@racional/api/withdrawals";
import { TransferOperationForm } from "@/modules/transfer/components/transfer-operation-form";
import { OPERATIONS_COPY } from "@/modules/portfolios/operations/constants/operations";
import { useTransferOperation } from "@/modules/transfer/hooks/use-transfer-operation";
import { useTransferEntry } from "@/modules/transfer/hooks/use-transfer-entry";

interface TransferOperationProps {
  portfolio: PortfolioDetail;
}

export function TransferOperation({ portfolio }: TransferOperationProps) {
  const { data: availability } = usePortfolioAvailability(portfolio.id);
  const goToTransfer = useTransferEntry();
  const operation = useTransferOperation(
    { portfolio, availability },
    { onContinue: (target) => void goToTransfer(target) },
  );

  return <TransferOperationForm operation={operation} submitLabel={OPERATIONS_COPY.transfer} />;
}
