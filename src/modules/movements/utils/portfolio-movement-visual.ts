import type { MovementType, StockMovementDetail } from "@racional/api/movements";
import { PORTFOLIO_ORDER_TYPES } from "@/modules/movements/constants/movements";
import { objectiveImageFor } from "@/modules/portfolios/utils/objective-image";

export type PortfolioMovementVisual =
  | { kind: "image"; src: string }
  | { kind: "child" }
  | { kind: "none" };

export function portfolioMovementVisual(
  order: StockMovementDetail,
  type: MovementType,
): PortfolioMovementVisual {
  const distribution = order.portfolioData?.distribution ?? [];
  const top = distribution.reduce<(typeof distribution)[number] | undefined>(
    (max, item) => (max && max.percentage >= item.percentage ? max : item),
    undefined,
  );
  if (top?.childIcon != null) return { kind: "child" };
  if (top) return { kind: "image", src: objectiveImageFor(top.investmentObjective?.toString()) };
  if (PORTFOLIO_ORDER_TYPES.includes(type) || !order.assetId) {
    return { kind: "image", src: objectiveImageFor(undefined) };
  }
  return { kind: "none" };
}
