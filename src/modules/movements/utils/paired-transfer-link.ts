import { MOVEMENT_TYPE, type MovementType, type StockMovementDetail } from "@racional/api/movements";
import { TRANSFER_LINK_COPY } from "@/modules/movements/constants/movements";

interface PairedTransferLink {
  movementId: string;
  type: MovementType;
  label: string;
}

export function pairedTransferLink(order: StockMovementDetail): PairedTransferLink | undefined {
  if (order.transferDepositId) {
    const finished = order.progress.length > 0 && order.progress.every((step) => step.finished);
    return finished
      ? { movementId: order.transferDepositId, type: MOVEMENT_TYPE.DEPOSIT, label: TRANSFER_LINK_COPY.viewDeposit }
      : undefined;
  }
  if (order.transferWithdrawalId) {
    return { movementId: order.transferWithdrawalId, type: MOVEMENT_TYPE.WITHDRAWAL, label: TRANSFER_LINK_COPY.viewWithdrawal };
  }
  return undefined;
}
