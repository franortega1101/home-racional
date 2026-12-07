import { Button } from "@racional/ui";
import {
  MOVEMENT_TYPE,
  type MovementDetailAction,
  type StockMovementDetail,
} from "@racional/api/movements";
import type { CancellableMovementType } from "@racional/api/orders";
import {
  CANCEL_ORDER_COPY,
  CANCEL_USD_WITHDRAWAL_COPY,
  cancelDescription,
} from "@/modules/movements/constants/movements";
import { useCancelOrderFlow } from "@/modules/movements/hooks/use-cancel-order-flow";
import { CancelOrderModal } from "./cancel-order-modal";
import { MovementDetailSections } from "./movement-detail-sections";

interface CancelActionButtonProps {
  action: MovementDetailAction | undefined;
  order: StockMovementDetail;
  movementType: CancellableMovementType;
}

export function CancelActionButton({
  action,
  order,
  movementType,
}: CancelActionButtonProps) {
  const { phase, errorTitle, errorBody, requestCancel, confirm, close } = useCancelOrderFlow(
    { movementId: order.movementId, movementType },
  );
  const isUsdSell = movementType === MOVEMENT_TYPE.USD_SELL;

  return (
    <>
      {action ? (
        <Button size="small" variant="plainDanger" onClick={requestCancel}>
          {action.title}
        </Button>
      ) : null}
      <CancelOrderModal
        phase={phase}
        copy={isUsdSell ? CANCEL_USD_WITHDRAWAL_COPY : CANCEL_ORDER_COPY}
        description={cancelDescription(order, movementType)}
        summary={
          isUsdSell ? (
            <MovementDetailSections
              groups={[
                [
                  {
                    title: CANCEL_USD_WITHDRAWAL_COPY.amountLabel,
                    value:
                      order.details.sections
                        .flat()
                        .find((row) => row.title === CANCEL_USD_WITHDRAWAL_COPY.usdAmountRowTitle)
                        ?.value ?? order.amountFormatted,
                  },
                  {
                    title: CANCEL_USD_WITHDRAWAL_COPY.destinationLabel,
                    value: CANCEL_USD_WITHDRAWAL_COPY.destinationValue,
                  },
                ],
              ]}
            />
          ) : null
        }
        errorTitle={errorTitle}
        errorBody={errorBody}
        onConfirm={confirm}
        onClose={close}
      />
    </>
  );
}
