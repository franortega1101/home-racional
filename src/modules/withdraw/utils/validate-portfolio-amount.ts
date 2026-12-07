import {
  MIN_WITHDRAWAL_CLP,
  PORTFOLIO_WITHDRAWAL_SOURCE,
  type PortfolioAvailability,
  type PortfolioWithdrawalSource,
} from "@racional/api/withdrawals";
import { Currency, formatCurrency } from "@racional/ui";
import { PORTFOLIO_AMOUNT_COPY } from "@/modules/withdraw/constants/withdraw";

export interface OutflowRules {
  limit: number;
  minimum: number;
  minimumError: string;
  exceedsError: string;
}

interface OutflowCopy {
  minError: (amount: string) => string;
  exceedsError: string;
}

interface OutflowRulesInput {
  available: number;
  minimum: number;
  fixedMinimum: boolean;
  copy: OutflowCopy;
}

export function assetAvailableFor(
  availability: PortfolioAvailability,
  assetId: string | undefined,
): number {
  return (
    availability.perAsset.find((asset) => asset.assetId === assetId)?.availableForWithdrawal ?? 0
  );
}

export function portfolioAvailableFor(
  availability: PortfolioAvailability,
  source: PortfolioWithdrawalSource,
  assetId: string | undefined,
): number {
  switch (source) {
    case PORTFOLIO_WITHDRAWAL_SOURCE.ASSET:
      return assetAvailableFor(availability, assetId);
    case PORTFOLIO_WITHDRAWAL_SOURCE.CASH:
      return availability.availableCashExcess;
    default:
      return availability.availableForWithdrawal;
  }
}

export function outflowRules({
  available,
  minimum,
  fixedMinimum,
  copy,
}: OutflowRulesInput): OutflowRules {
  const limit = Math.floor(available);
  const effectiveMinimum = fixedMinimum ? minimum : Math.min(limit, minimum);
  return {
    limit,
    minimum: effectiveMinimum,
    minimumError: copy.minError(formatCurrency(effectiveMinimum, Currency.CLP)),
    exceedsError: copy.exceedsError,
  };
}

export function portfolioAmountRules(
  available: number,
  source: PortfolioWithdrawalSource,
): OutflowRules {
  return outflowRules({
    available,
    minimum: MIN_WITHDRAWAL_CLP,
    fixedMinimum: source === PORTFOLIO_WITHDRAWAL_SOURCE.CASH,
    copy: PORTFOLIO_AMOUNT_COPY,
  });
}

export function outflowAmountError(amount: number | null, rules: OutflowRules): string | undefined {
  if (amount === null || amount <= 0) return undefined;
  if (amount < rules.minimum) return rules.minimumError;
  if (amount > rules.limit) return rules.exceedsError;
  return undefined;
}

export function isOutflowAmountValid(amount: number | null, rules: OutflowRules): boolean {
  return amount !== null && amount > 0 && outflowAmountError(amount, rules) === undefined;
}
