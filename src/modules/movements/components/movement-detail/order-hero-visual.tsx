import type { MovementType, StockMovementDetail } from "@racional/api/movements";
import { Icon } from "@racional/ui";
import { OrderVisual } from "@/modules/movements/components/movement-detail/order-visual";
import { portfolioMovementVisual } from "@/modules/movements/utils/portfolio-movement-visual";

interface OrderHeroVisualProps {
  order: StockMovementDetail;
  type: MovementType;
  logo?: string;
}

export function OrderHeroVisual({ order, type, logo }: OrderHeroVisualProps) {
  const visual = portfolioMovementVisual(order, type);
  if (!logo && visual.kind === "child") {
    return (
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-background-secondary">
        <Icon name="baby" size="md" tone="primary" />
      </span>
    );
  }
  const src = visual.kind === "image" ? visual.src : undefined;
  return <OrderVisual assetId={order.assetId} type={type} logo={logo ?? src} size="lg" />;
}
