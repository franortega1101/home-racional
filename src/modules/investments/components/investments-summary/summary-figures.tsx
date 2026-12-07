import { Amount, cn } from "@racional/ui";
import { useBalanceHidden } from "@/modules/balance-visibility/store/balance-visibility.store";
import { BalanceToggle } from "@/modules/balance-visibility/components/balance-toggle";
import { HiddenBalancePerformance } from "@/modules/balance-visibility/components/hidden-balance-performance";
import { SummaryGain } from "./summary-gain";
import { MarketStatusLabel } from "./market-status-label";

interface SummaryFiguresProps {
  totalAmountFormatted: string;
  toggle?: "shown" | "hidden";
  gain?: { percentage: number; amount: number; amountFormatted: string };
  percentage?: "shown" | "hidden";
  updatedAtLabel?: string;
  marketStatus?: "open" | "closed";
}

export function SummaryFigures({
  totalAmountFormatted,
  toggle = "shown",
  gain,
  percentage = "shown",
  updatedAtLabel,
  marketStatus = "closed",
}: SummaryFiguresProps) {
  const hidden = useBalanceHidden();

  return (
    <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
      <div className="flex items-center gap-3">
        <span key={String(hidden)} className="grid items-center animate-[balance-swap_450ms_ease-out]">
          <span className={cn("col-start-1 row-start-1", hidden && "invisible")}>
            <Amount value={totalAmountFormatted} size="large" />
          </span>
          <span className={cn("col-start-1 row-start-1", !hidden && "invisible")}>
            <HiddenBalancePerformance gain={gain} percentage={percentage} toggle="hidden" />
          </span>
        </span>
        {toggle === "shown" || hidden ? <BalanceToggle /> : null}
      </div>
      <div className="flex flex-col items-end gap-1 max-sm:items-start">
        <span className={cn(hidden && "invisible")}>
          <SummaryGain gain={gain} percentage={percentage} />
        </span>
        <MarketStatusLabel label={updatedAtLabel} marketStatus={marketStatus} />
      </div>
    </div>
  );
}
