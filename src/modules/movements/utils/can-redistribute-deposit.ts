import type { StockMovementDetail } from "@racional/api/movements";
import {
  ORDER_SENT_STEP_TYPE,
  REDISTRIBUTABLE_MOVEMENT_TYPE,
} from "@/modules/movements/constants/movements";

export function canRedistributeDeposit(order: StockMovementDetail): boolean {
  const orderSent = order.progress.some((step) => step.type === ORDER_SENT_STEP_TYPE && step.finished);
  const isTransfer = Boolean(order.transferDepositId ?? order.transferWithdrawalId);
  return order.type === REDISTRIBUTABLE_MOVEMENT_TYPE && !orderSent && !isTransfer;
}
