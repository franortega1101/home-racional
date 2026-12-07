import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  CANCEL_ORDER_OUTCOME,
  useCancelOrder,
  type CancelOrderOutcome,
  type CancellableMovementType,
} from "@racional/api/orders";
import { MOVEMENT_TYPE, MOVEMENTS_QUERY_KEY } from "@racional/api/movements";
import {
  CANCEL_ORDER_COPY,
  CANCEL_PHASE,
  CANCEL_USD_WITHDRAWAL_COPY,
  PORTFOLIO_CANCEL_ORDER_COPY,
  type CancelPhase,
} from "@/modules/movements/constants/movements";
import { TOAST_TONE } from "@/modules/toast/constants/toast";
import { showToast } from "@/modules/toast/store/toast.store";

interface UseCancelOrderFlowParams {
  movementId: string;
  movementType: CancellableMovementType;
}

function derivePhase(open: boolean, pending: boolean, failed: boolean): CancelPhase {
  if (!open) return CANCEL_PHASE.IDLE;
  if (pending) return CANCEL_PHASE.CANCELLING;
  if (failed) return CANCEL_PHASE.ERROR;
  return CANCEL_PHASE.CONFIRM;
}

function errorTitleFor(
  outcome: CancelOrderOutcome | undefined,
  movementType: CancellableMovementType,
): string {
  const isPortfolioTimeout =
    movementType === MOVEMENT_TYPE.PORTFOLIO_SELL && outcome?.kind === CANCEL_ORDER_OUTCOME.TIMEOUT;
  return isPortfolioTimeout ? PORTFOLIO_CANCEL_ORDER_COPY.timeoutTitle : CANCEL_ORDER_COPY.errorTitle;
}

function errorBodyFor(
  outcome: CancelOrderOutcome | undefined,
  movementType: CancellableMovementType,
): string {
  const copy = movementType === MOVEMENT_TYPE.PORTFOLIO_SELL ? PORTFOLIO_CANCEL_ORDER_COPY : CANCEL_ORDER_COPY;
  if (outcome?.kind === CANCEL_ORDER_OUTCOME.TIMEOUT) return copy.timeoutBody;
  return outcome?.message ?? copy.errorBody;
}

export function useCancelOrderFlow({ movementId, movementType }: UseCancelOrderFlowParams) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const cancelMutation = useCancelOrder();
  const isUsdSell = movementType === MOVEMENT_TYPE.USD_SELL;
  const [open, setOpen] = useState(false);
  const outcome = cancelMutation.data;
  const failed =
    cancelMutation.isError ||
    (outcome !== undefined && outcome.kind !== CANCEL_ORDER_OUTCOME.CANCELLED);

  const unconfirmed =
    isUsdSell && (cancelMutation.isError || outcome?.kind === CANCEL_ORDER_OUTCOME.TIMEOUT);
  const refreshMovement = () => void queryClient.invalidateQueries({ queryKey: MOVEMENTS_QUERY_KEY });

  const close = () => {
    setOpen(false);
    cancelMutation.reset();
  };

  const confirm = () =>
    cancelMutation.mutate(
      { movementId, movementType },
      {
        onSuccess: (result) => {
          if (result.kind !== CANCEL_ORDER_OUTCOME.CANCELLED) {
            if (isUsdSell) refreshMovement();
            return;
          }
          close();
          showToast({
            title: isUsdSell ? CANCEL_USD_WITHDRAWAL_COPY.successTitle : CANCEL_ORDER_COPY.successTitle,
            description: isUsdSell ? undefined : CANCEL_ORDER_COPY.successBody,
            tone: TOAST_TONE.POSITIVE,
          });
          void navigate({ to: isUsdSell ? "/home" : "/movements" });
        },
        onError: () => {
          if (isUsdSell) refreshMovement();
        },
      },
    );

  return {
    phase: derivePhase(open, cancelMutation.isPending, failed),
    errorTitle: unconfirmed ? CANCEL_USD_WITHDRAWAL_COPY.unconfirmedTitle : errorTitleFor(outcome, movementType),
    errorBody: unconfirmed ? CANCEL_USD_WITHDRAWAL_COPY.unconfirmedBody : errorBodyFor(outcome, movementType),
    requestCancel: () => setOpen(true),
    confirm,
    close,
  };
}
