import { GrowthBadge, Text } from "@racional/ui";
import { formatPercent } from "@/lib/format";

interface SummaryGainProps {
  gain?: { percentage: number; amount: number; amountFormatted: string };
  percentage?: "shown" | "hidden";
}

export function SummaryGain({ gain, percentage = "shown" }: SummaryGainProps) {
  if (!gain) return null;

  const isPercentagePositive = gain.percentage >= 0;
  const isAmountPositive = gain.amount >= 0;

  return (
    <div className="flex items-center gap-2">
      <Text as="span" size="small" variant={isAmountPositive ? "positive" : "negative"}>
        {gain.amountFormatted}
      </Text>
      {percentage === "shown" ? (
        <GrowthBadge
          direction={isPercentagePositive ? "up" : "down"}
          value={formatPercent(gain.percentage)}
        />
      ) : null}
    </div>
  );
}
