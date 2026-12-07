import { Heading, Text } from "@racional/ui";
import type { PassiveMovementDetail } from "@racional/api/movements";
import { COMMISSION_BREAKDOWN_COPY } from "@/modules/movements/constants/movements";

interface CommissionBreakdownProps {
  passive: PassiveMovementDetail;
}

export function CommissionBreakdown({ passive }: CommissionBreakdownProps) {
  return (
    <section className="flex flex-col gap-4">
      <Heading as="h3">{COMMISSION_BREAKDOWN_COPY.title}</Heading>
      <div className="flex flex-col border-t border-border-secondary">
        {passive.portfolioDistribution?.map((item) => (
          <div
            key={item.portfolioId}
            className="flex items-center justify-between gap-3 border-b border-border-secondary py-3"
          >
            <Text as="span" size="small" variant="secondary">
              {item.portfolioName}
            </Text>
            <Text as="span" size="small">
              {item.amountFormatted}
            </Text>
          </div>
        ))}
        <div className="flex items-center justify-between gap-3 py-3">
          <Text as="span" weight="medium">
            {COMMISSION_BREAKDOWN_COPY.total}
          </Text>
          <Text as="span" weight="medium">
            {passive.netAmountFormatted}
          </Text>
        </div>
      </div>
    </section>
  );
}
