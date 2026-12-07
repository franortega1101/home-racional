import { Card, Heading, Text } from "@racional/ui";
import type { MovementType, StockMovementDetail } from "@racional/api/movements";
import {
  MOVEMENT_DETAIL_COPY,
  PORTFOLIO_FAILURE_ABOVE_HERO_KINDS,
} from "@/modules/movements/constants/movements";
import { canRedistributeDeposit } from "@/modules/movements/utils/can-redistribute-deposit";
import { pairedTransferLink } from "@/modules/movements/utils/paired-transfer-link";
import { useRedistributeDeposit } from "@/modules/movements/hooks/use-redistribute-deposit";
import { MovementActions } from "@/modules/movements/components/movement-detail/movement-actions";
import { MovementDetailHeader } from "@/modules/movements/components/movement-detail/movement-detail-header";
import { MovementPortfolioData } from "@/modules/movements/components/movement-detail/movement-portfolio-data";
import { MovementTransferLink } from "@/modules/movements/components/movement-detail/movement-transfer-link";
import { OrderHeroVisual } from "@/modules/movements/components/movement-detail/order-hero-visual";
import { PortfolioMovementFailure } from "@/modules/movements/components/movement-detail/portfolio-movement-failure";
import { MovementProgress } from "@/modules/movements/components/movement-detail/movement-progress";

interface PortfolioOrderDetailProps {
  order: StockMovementDetail;
  type: MovementType;
  logo?: string;
}

export function PortfolioOrderDetail({ order, type, logo }: PortfolioOrderDetailProps) {
  const redistributeDeposit = useRedistributeDeposit(type);
  const hasHeroText = Boolean(order.heroDescription || pairedTransferLink(order));
  const failureAboveHero = order.failure
    ? PORTFOLIO_FAILURE_ABOVE_HERO_KINDS.has(order.failure.kind)
    : false;
  const failure = order.failure ? (
    <PortfolioMovementFailure failure={order.failure} assetId={order.assetId} />
  ) : null;
  return (
    <div className="flex flex-col gap-5">
      <MovementDetailHeader title={order.title} />
      {failureAboveHero ? failure : null}

      <div className="flex items-center gap-4">
        <OrderHeroVisual order={order} type={type} logo={logo} />
        {hasHeroText ? (
          <div className="whitespace-pre-line">
            <Text size="small" variant="secondary">
              {order.heroDescription}
              <MovementTransferLink order={order} />
            </Text>
          </div>
        ) : null}
      </div>

      {failureAboveHero ? null : failure}

      {order.progress.length > 0 ? (
        <Card padding="compact">
          <section className="flex flex-col gap-4">
            <Heading as="h3">
              {order.progressTitle ?? MOVEMENT_DETAIL_COPY.progressTitle}
            </Heading>
            <MovementProgress steps={order.progress} />
          </section>
        </Card>
      ) : null}

      {order.portfolioData ? (
        <MovementPortfolioData
          data={order.portfolioData}
          onRedistribute={
            canRedistributeDeposit(order)
              ? () => void redistributeDeposit(order.movementId, order.amountFormatted)
              : undefined
          }
        />
      ) : null}

      <div className="flex justify-center">
        <MovementActions order={order} movementType={type} />
      </div>
    </div>
  );
}
