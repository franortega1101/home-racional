import { Button } from "@racional/ui";
import {
  MOVEMENT_ACTION_TYPE,
  type MovementDetailAction,
  type MovementType,
  type StockMovementDetail,
} from "@racional/api/movements";
import { isCancellableMovementType } from "@/modules/movements/constants/movements";
import { useMovementAction } from "@/modules/movements/hooks/use-movement-action";
import { CancelActionButton } from "./cancel-action-button";

export type MovementActionResolver = (action: MovementDetailAction) => (() => void) | undefined;

interface MovementActionsProps {
  order: StockMovementDetail;
  movementType: MovementType;
  resolveAction?: MovementActionResolver;
}

export function MovementActions({ order, movementType, resolveAction }: MovementActionsProps) {
  const runAction = useMovementAction(order.assetId, movementType);
  const cancelType = order.type;
  const cancellable = isCancellableMovementType(cancelType);
  const cancelAction = order.actions.find((action) => action.type === MOVEMENT_ACTION_TYPE.CANCEL);
  const otherActions = order.actions.filter((action) => action.type !== MOVEMENT_ACTION_TYPE.CANCEL);
  if (otherActions.length === 0 && !cancellable) return null;
  return (
    <div className="flex flex-wrap items-center gap-3 empty:hidden">
      {otherActions.map((action, index) => (
        <Button
          key={index}
          size="small"
          variant={action.isPrimary ? "primary" : "secondary"}
          onClick={
            resolveAction?.(action) ??
            (() => runAction(action, order.movementId, order.amountFormatted))
          }
        >
          {action.title}
        </Button>
      ))}
      {cancellable ? (
        <CancelActionButton
          action={cancelAction}
          order={order}
          movementType={cancelType}
        />
      ) : null}
    </div>
  );
}
