import { useMovementDetail, type MovementType } from "@racional/api/movements";
import { isPortfolioOrder } from "@/modules/movements/utils/is-portfolio-order";
import { OrderDetail } from "./order-detail";
import { PassiveDetail } from "./passive-detail";
import { PortfolioOrderDetail } from "./portfolio-order-detail";

interface MovementDetailContentProps {
  movementId: string;
  type: MovementType;
  logo?: string;
}

export function MovementDetailContent({
  movementId,
  type,
  logo,
}: MovementDetailContentProps) {
  const { data: detail } = useMovementDetail(movementId, type);
  if (detail.kind === "passive") {
    return <PassiveDetail passive={detail.passive} />;
  }
  if (isPortfolioOrder(detail.order)) {
    return <PortfolioOrderDetail order={detail.order} type={type} logo={logo} />;
  }
  return <OrderDetail order={detail.order} type={type} logo={logo} />;
}
