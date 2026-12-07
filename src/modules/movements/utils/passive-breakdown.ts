import { MOVEMENT_CATEGORY, type PassiveMovementDetail } from "@racional/api/movements";
import { PASSIVE_BREAKDOWN_LABELS } from "@/modules/movements/constants/movements";

export interface PassiveBreakdownRow {
  label: string;
  value: string;
  emphasis: "regular" | "received";
}

function dualCurrencyGroup(
  original: string,
  received: string,
  fxRate: string | undefined,
): PassiveBreakdownRow[] {
  const rows: PassiveBreakdownRow[] = [
    { label: PASSIVE_BREAKDOWN_LABELS.dividendOriginalUSD, value: original, emphasis: "regular" },
  ];
  if (fxRate) {
    rows.push({ label: PASSIVE_BREAKDOWN_LABELS.fxRate, value: fxRate, emphasis: "regular" });
  }
  rows.push({ label: PASSIVE_BREAKDOWN_LABELS.dividendReceivedCLP, value: received, emphasis: "received" });
  return rows;
}

export function passiveBreakdownGroups(passive: PassiveMovementDetail): PassiveBreakdownRow[][] {
  const isDividend = passive.category === MOVEMENT_CATEGORY.STOCKS;
  const received: PassiveBreakdownRow = {
    label: isDividend
      ? PASSIVE_BREAKDOWN_LABELS.dividendReceived
      : PASSIVE_BREAKDOWN_LABELS.interestReceived,
    value: passive.netAmountFormatted,
    emphasis: "received",
  };
  const groups: PassiveBreakdownRow[][] = [];
  if (passive.grossAmountFormatted && passive.taxAmountFormatted) {
    groups.push([
      {
        label: isDividend
          ? PASSIVE_BREAKDOWN_LABELS.dividendGross
          : PASSIVE_BREAKDOWN_LABELS.interestGross,
        value: passive.grossAmountFormatted,
        emphasis: "regular",
      },
      {
        label: PASSIVE_BREAKDOWN_LABELS.withholdingTax,
        value: passive.taxAmountFormatted,
        emphasis: "regular",
      },
      received,
    ]);
  }
  if (isDividend && passive.amountUSDOriginalFormatted && passive.amountCLPFormatted) {
    groups.push(
      dualCurrencyGroup(
        passive.amountUSDOriginalFormatted,
        passive.amountCLPFormatted,
        passive.fxRateFormatted,
      ),
    );
  }
  return groups.length > 0 ? groups : [[received]];
}
