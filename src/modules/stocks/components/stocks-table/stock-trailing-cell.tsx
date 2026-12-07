import type { Position } from "@racional/api/stocks-positions";
import { Currency, formatCurrency, GrowthBadge, Text } from "@racional/ui";
import { formatPercent } from "@/lib/format";

interface StockTrailingCellProps {
  position: Position;
  mask: (value: string) => string;
}

export function StockTrailingCell({ position, mask }: StockTrailingCellProps) {
  const positive = position.unrealizedPL >= 0;
  return (
    <div className="flex flex-col items-end gap-1">
      <GrowthBadge
        direction={positive ? "up" : "down"}
        frame="plain"
        value={formatPercent(position.unrealizedPLPercent)}
      />
      <Text as="span" size="xsmall" variant="tertiary">
        {mask(`${positive ? "+" : ""}${formatCurrency(position.unrealizedPL, Currency.USD)}`)}
      </Text>
    </div>
  );
}
