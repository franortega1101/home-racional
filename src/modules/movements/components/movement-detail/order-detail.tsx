import { Card, Heading, Icon, Text } from "@racional/ui";
import { BannersSection } from "@/modules/banners/components/banners-section";
import type { MovementType, StockMovementDetail } from "@racional/api/movements";
import {
  MOVEMENT_DETAIL_COPY,
  ORDER_TITLE_TYPES,
} from "@/modules/movements/constants/movements";
import { canRedistributeDeposit } from "@/modules/movements/utils/can-redistribute-deposit";
import { movementBannerPlacement } from "@/modules/movements/utils/movement-banner-placement";
import { useRedistributeDeposit } from "@/modules/movements/hooks/use-redistribute-deposit";
import { orderTypeLabel } from "@/modules/movements/utils/order-type-label";
import { MovementActions } from "@/modules/movements/components/movement-detail/movement-actions";
import { MovementDetailHeader } from "@/modules/movements/components/movement-detail/movement-detail-header";
import { MovementDetailSections } from "@/modules/movements/components/movement-detail/movement-detail-sections";
import { MovementPortfolioData } from "@/modules/movements/components/movement-detail/movement-portfolio-data";
import { MovementFailure } from "@/modules/movements/components/movement-detail/movement-failure";
import { MovementProgress } from "@/modules/movements/components/movement-detail/movement-progress";
import { MovementTransferLink } from "@/modules/movements/components/movement-detail/movement-transfer-link";
import { OrderHeroVisual } from "@/modules/movements/components/movement-detail/order-hero-visual";

interface OrderDetailProps {
  order: StockMovementDetail;
  type: MovementType;
  logo?: string;
}

export function OrderDetail({ order, type, logo }: OrderDetailProps) {
  const headerTitle = ORDER_TITLE_TYPES.includes(type)
    ? `${MOVEMENT_DETAIL_COPY.orderTitlePrefix} ${order.isAmountEstimated ? MOVEMENT_DETAIL_COPY.estimatedAmountPrefix : ""}${order.amountFormatted}`
    : order.title;
  const bannerPlacement = movementBannerPlacement(type, order.progress);
  const redistributeDeposit = useRedistributeDeposit(type);
  return (
    <div className="flex flex-col gap-5">
      <MovementDetailHeader title={headerTitle} rightLabel={orderTypeLabel(order)} />
      {bannerPlacement ? <BannersSection placement={bannerPlacement} /> : null}

      <div className="flex items-center gap-4">
        <OrderHeroVisual order={order} type={type} logo={logo} />
        {order.heroDescription ? (
          <Text size="small" variant="secondary">
            {order.heroDescription}
            <MovementTransferLink order={order} />
          </Text>
        ) : null}
      </div>

      {order.failure ? (
        <MovementFailure failure={order.failure} assetId={order.assetId} />
      ) : null}

      {order.progress.length > 0 ? (
        <Card padding="compact">
          <section className="flex flex-col gap-4">
            <Heading as="h3">
              {MOVEMENT_DETAIL_COPY.progressTitle}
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

      {order.details.sections.length > 0 ? (
        <Card padding="compact">
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <Heading as="h3">{order.details.title}</Heading>
              {order.fromRecurring ? <Icon name="recurring" size="sm" /> : null}
            </div>
            <MovementDetailSections groups={order.details.sections} />
            {order.footnote ? (
              <Text size="small" variant="tertiary">
                {order.footnote}
              </Text>
            ) : null}
          </section>
        </Card>
      ) : null}

      <div className="flex justify-center">
        <MovementActions order={order} movementType={type} />
      </div>
    </div>
  );
}
