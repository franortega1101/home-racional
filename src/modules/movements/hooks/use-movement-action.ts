import { useNavigate } from "@tanstack/react-router";
import {
  MOVEMENT_ACTION_TYPE,
  type MovementDetailAction,
  type MovementType,
} from "@racional/api/movements";
import { SEARCH_MARKET } from "@racional/api/unified-search";
import { useIsPro } from "@racional/api/user";
import {
  ORDER_INTENT,
  RECURRING_UPSELL,
  type OrderIntent,
} from "@/modules/orders/constants/orders";
import { RECURRENT_BUYS_PATH } from "@/modules/recurrent-buys/constants/recurrent-buys";
import { SELL_MOVEMENT_TYPES } from "@/modules/movements/constants/movements";
import { showProUpsell } from "@/modules/subscription/store/pro-gate.store";
import { useRedistributeDeposit } from "@/modules/movements/hooks/use-redistribute-deposit";

function resolveIntent(
  action: MovementDetailAction,
  movementType: MovementType,
): OrderIntent {
  if (action.type === MOVEMENT_ACTION_TYPE.CREATE_RECURRING) {
    return ORDER_INTENT.RECURRING;
  }
  if (SELL_MOVEMENT_TYPES.includes(movementType)) {
    return ORDER_INTENT.SELL;
  }
  return ORDER_INTENT.BUY;
}

export function useMovementAction(
  assetId: string,
  movementType: MovementType,
) {
  const navigate = useNavigate();
  const isPro = useIsPro();
  const redistributeDeposit = useRedistributeDeposit(movementType);

  return (action: MovementDetailAction, movementId: string, amountFormatted: string) => {
    if (action.type === MOVEMENT_ACTION_TYPE.CREATE_RECURRING && !isPro) {
      showProUpsell(RECURRING_UPSELL, "recurring_purchase_gate");
      return;
    }
    if (action.type === MOVEMENT_ACTION_TYPE.VIEW_RECURRING) {
      return navigate({ to: RECURRENT_BUYS_PATH });
    }
    if (action.type === MOVEMENT_ACTION_TYPE.REDISTRIBUTE_DEPOSIT) {
      return redistributeDeposit(movementId, amountFormatted);
    }
    return navigate({
      to: "/assets/$assetId",
      params: { assetId },
      search: { intent: resolveIntent(action, movementType), market: SEARCH_MARKET.US },
    });
  };
}
