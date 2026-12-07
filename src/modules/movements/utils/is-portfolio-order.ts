import type { StockMovementDetail } from "@racional/api/movements";
import { PORTFOLIO_ORDER_TYPES } from "@/modules/movements/constants/movements";

const PORTFOLIO_TYPES: readonly string[] = PORTFOLIO_ORDER_TYPES;

export function isPortfolioOrder(order: StockMovementDetail): boolean {
  return PORTFOLIO_TYPES.includes(order.type);
}
