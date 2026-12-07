import { SegmentedControl } from "@racional/ui";
import { STOCKS_CURRENCY_OPTIONS } from "@/modules/investments/constants/stocks-currency";
import { useStocksCurrencyToggle } from "@/modules/investments/hooks/use-stocks-currency-toggle";

export function StocksCurrencyToggle() {
  const { visible, currency, setCurrency } = useStocksCurrencyToggle();
  if (!visible) return null;

  return (
    <div className="w-[106px] shrink-0">
      <SegmentedControl
        variant="track"
        tone="surface"
        size="small"
        width="full"
        options={[...STOCKS_CURRENCY_OPTIONS]}
        value={currency}
        onChange={setCurrency}
      />
    </div>
  );
}
