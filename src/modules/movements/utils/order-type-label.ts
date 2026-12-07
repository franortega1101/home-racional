import type { StockMovementDetail } from "@racional/api/movements";
import { ORDER_TYPE_ROW_TITLE } from "@/modules/movements/constants/movements";

export function orderTypeLabel(order: StockMovementDetail): string | undefined {
  for (const group of order.details.sections) {
    const row = group.find((item) => item.title === ORDER_TYPE_ROW_TITLE);
    if (row) return row.value;
  }
  return undefined;
}
