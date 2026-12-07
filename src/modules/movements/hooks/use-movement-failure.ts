import { useNavigate } from "@tanstack/react-router";
import type { MovementFailure } from "@racional/api/movements";
import { SEARCH_MARKET } from "@racional/api/unified-search";
import { ACCOUNT_DATA_FORM, ACCOUNT_SECTION } from "@/modules/account/constants/account";
import { HELP_CENTER_URL } from "@/modules/navigation/constants/header-constants";
import { ORDER_INTENT } from "@/modules/orders/constants/orders";
import { openSupport } from "@/modules/support/client/support-chat-client";
import {
  MOVEMENT_FAILURE_ACTION,
  MOVEMENT_FAILURE_ACTION_LABEL,
} from "@/modules/movements/constants/movements";

export function useMovementFailure(
  failure: MovementFailure,
  assetId: string,
  labels: ReadonlyMap<string, string> = MOVEMENT_FAILURE_ACTION_LABEL,
) {
  const navigate = useNavigate();
  const action = failure.action;

  const run = () => {
    switch (action) {
      case MOVEMENT_FAILURE_ACTION.RETRY_BUY:
      case MOVEMENT_FAILURE_ACTION.RETRY_SELL:
        void navigate({
          to: "/assets/$assetId",
          params: { assetId },
          search: {
            intent:
              action === MOVEMENT_FAILURE_ACTION.RETRY_BUY
                ? ORDER_INTENT.BUY
                : ORDER_INTENT.SELL,
            market: SEARCH_MARKET.US,
          },
        });
        return;
      case MOVEMENT_FAILURE_ACTION.UPDATE_BANK_DATA:
        void navigate({
          to: "/account",
          search: { section: ACCOUNT_SECTION.DATA, form: ACCOUNT_DATA_FORM.BANK },
        });
        return;
      default:
        openSupport(HELP_CENTER_URL);
    }
  };

  return {
    label: action ? (labels.get(action) ?? null) : null,
    run,
  };
}
