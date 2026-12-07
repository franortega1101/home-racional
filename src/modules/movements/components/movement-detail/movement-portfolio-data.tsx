import { Button, Heading, Text } from "@racional/ui";
import type { MovementPortfolioData } from "@racional/api/movements";
import { AssetAvatar } from "@/modules/portfolios/components/asset-avatar/asset-avatar";
import { CASH_ASSET_ID } from "@/modules/portfolios/constants/portfolios";
import { CashReinvestmentNotice } from "@/modules/movements/components/movement-detail/cash-reinvestment-notice";
import { MovementEstimatedAssetRow } from "@/modules/movements/components/movement-detail/movement-estimated-asset-row";
import {
  MOVEMENT_DETAIL_COPY,
  MOVEMENT_PORTFOLIO_COPY,
} from "@/modules/movements/constants/movements";

const MAX_PERCENTAGE = 100;

interface MovementPortfolioDataProps {
  data: MovementPortfolioData;
  onRedistribute?: () => void;
}

export function MovementPortfolioData({ data, onRedistribute }: MovementPortfolioDataProps) {
  const distribution = data.distribution ?? [];
  const assets = data.estimatedAssets ?? [];

  return (
    <>
      {distribution.length > 0 ? (
        <section className="flex flex-col gap-3">
          <Heading as="h3">
            {data.distributionTitle ?? MOVEMENT_DETAIL_COPY.distributionTitle}
          </Heading>
          <div className="flex flex-col gap-4">
            {distribution.map((item) => {
              const percentage = Math.min(Math.max(Math.round(item.percentage), 0), MAX_PERCENTAGE);
              return (
                <div key={item.portfolioId} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-4">
                    <Text size="small" variant="secondary">
                      {item.portfolioName}
                    </Text>
                    <Text size="small" weight="medium">
                      {`${percentage}%`}
                    </Text>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-background-secondary">
                    <div
                      className="h-full w-[var(--bar-width)] rounded-full bg-content-positive"
                      style={{ "--bar-width": `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          {onRedistribute && data.redistributeButtonText ? (
            <div>
              <Button size="small" variant="secondary" onClick={onRedistribute}>
                {data.redistributeButtonText}
              </Button>
            </div>
          ) : null}
        </section>
      ) : null}

      {assets.length > 0 ? (
        <section className="flex flex-col gap-3">
          {data.estimatedAssetsTitle ? (
            <Heading as="h3">{data.estimatedAssetsTitle}</Heading>
          ) : null}
          <div className="flex flex-col">
            {assets.map((asset) => (
              <MovementEstimatedAssetRow key={asset.assetId} asset={asset} />
            ))}
            {data.cashRemainder && data.cashRemainderLabel ? (
              <div className="flex items-center gap-4 py-2.5">
                <AssetAvatar assetId={CASH_ASSET_ID} size="md" />
                <span className="min-w-0 flex-1">
                  <Text as="span" size="small">
                    {MOVEMENT_PORTFOLIO_COPY.cash}
                  </Text>
                </span>
                <Text as="span" size="small">
                  {data.cashRemainder}
                </Text>
              </div>
            ) : null}
          </div>
          {data.estimatedAssetsFooter ? (
            <Text size="xsmall" variant="tertiary">
              {data.estimatedAssetsFooter}
            </Text>
          ) : null}
          {data.cashReinvestmentNotice ? (
            <CashReinvestmentNotice notice={data.cashReinvestmentNotice} />
          ) : null}
        </section>
      ) : null}
    </>
  );
}
