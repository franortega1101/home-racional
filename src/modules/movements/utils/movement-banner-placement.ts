import { BANNER_PLACEMENT, type BannerPlacement } from "@racional/api/banners";
import type { MovementDetailStep, MovementType } from "@racional/api/movements";
import {
  BUY_MOVEMENT_TYPES,
  SELL_MOVEMENT_TYPES,
} from "@/modules/movements/constants/movements";

const STOCK_SOLD_STEP = "stock_sold";
const USD_RECEIVED_STEP = "usd_received";

function isFinished(steps: MovementDetailStep[], type: string): boolean {
  return steps.find((step) => step.type === type)?.finished === true;
}

export function movementBannerPlacement(
  type: MovementType,
  steps: MovementDetailStep[],
): BannerPlacement | null {
  if (SELL_MOVEMENT_TYPES.includes(type)) {
    return isFinished(steps, STOCK_SOLD_STEP) && !isFinished(steps, USD_RECEIVED_STEP)
      ? BANNER_PLACEMENT.MOVEMENT_SELL
      : null;
  }
  if (BUY_MOVEMENT_TYPES.includes(type)) {
    return steps.at(-1)?.finished === true ? null : BANNER_PLACEMENT.MOVEMENT_INFO;
  }
  return null;
}
