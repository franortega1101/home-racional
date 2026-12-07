import { useFinancialData } from "@racional/api/bank-data";
import type { PortfolioDetail } from "@racional/api/portfolios";
import {
  PORTFOLIO_WITHDRAWAL_SOURCE,
  WITHDRAWAL_KIND,
  type PortfolioAvailability,
  type PortfolioWithdrawalSource,
} from "@racional/api/withdrawals";
import { Currency, formatCurrency } from "@racional/ui";
import {
  funnels,
  SELL_BLOCK_REASONS,
  SELL_TYPES,
  useOnRendered,
  type SellSource,
} from "@/modules/analytics";
import { useSellOrigin } from "@/modules/withdraw/hooks/use-sell-origin";
import { toSelectOption } from "@/modules/portfolios/utils/select-options";
import { WITHDRAW_VIEW, type WithdrawSearch } from "@/modules/withdraw/constants/withdraw";
import { useSellAmountForm } from "@/modules/withdraw/hooks/use-sell-amount-form";
import { availableLabel } from "@/modules/withdraw/utils/available-label";
import { bankAccountLabel } from "@/modules/bank-account/utils/bank-account-label";
import { portfolioSourceOptions } from "@/modules/withdraw/utils/portfolio-source-options";
import { sellableAssetOptions } from "@/modules/withdraw/utils/sellable-asset-options";
import {
  portfolioAmountRules,
  portfolioAvailableFor,
} from "@/modules/withdraw/utils/validate-portfolio-amount";

type WithdrawStepSearch = Omit<WithdrawSearch, "from">;

export interface PortfolioSelection {
  portfolio: PortfolioDetail;
  availability: PortfolioAvailability;
}

interface WithdrawOperationOptions {
  sellSource: SellSource;
  initial?: Pick<WithdrawSearch, "portfolioSource" | "assetId" | "amount" | "scope">;
  onContinue: (target: WithdrawStepSearch) => void;
}

export function useWithdrawOperation(
  selection: PortfolioSelection | null,
  { sellSource, initial, onContinue }: WithdrawOperationOptions,
) {
  const { data: financialData } = useFinancialData();
  const origin = useSellOrigin<PortfolioWithdrawalSource>(
    initial?.portfolioSource ?? PORTFOLIO_WITHDRAWAL_SOURCE.WHOLE,
    PORTFOLIO_WITHDRAWAL_SOURCE.ASSET,
    initial?.assetId,
  );
  const available = selection
    ? portfolioAvailableFor(selection.availability, origin.origin, origin.assetId)
    : 0;
  const input = useSellAmountForm({
    rules: portfolioAmountRules(available, origin.origin),
    initialAmount: initial?.amount,
    initialScope: initial?.scope,
  });
  const rendered = useOnRendered(selection?.portfolio.id ?? "", () => {
    if (selection) funnels.sell.start({ sellType: SELL_TYPES.PORTFOLIO, source: sellSource });
  });

  const assets = selection ? sellableAssetOptions(selection.portfolio, selection.availability) : [];
  const valid = selection !== null && origin.complete && input.valid;
  const hasBankAccount = Boolean(bankAccountLabel(financialData));

  return {
    rendered,
    source: origin.origin,
    sourceOptions: selection
      ? portfolioSourceOptions(selection.availability, assets.length).map((option) =>
          toSelectOption(
            option,
            option.value === PORTFOLIO_WITHDRAWAL_SOURCE.ASSET
              ? undefined
              : formatCurrency(
                  portfolioAvailableFor(selection.availability, option.value, undefined),
                  Currency.CLP,
                ),
          ),
        )
      : [],
    selectSource: (next: PortfolioWithdrawalSource) => {
      input.clearTotal();
      origin.select(next);
    },
    assets: origin.pickingAsset ? assets : null,
    assetId: origin.assetId ?? "",
    selectAsset: (next: string) => {
      input.clearTotal();
      origin.selectAsset(next);
    },
    form: input.form,
    setQuick: input.setQuick,
    setTotal: input.setTotal,
    availableLabel: selection ? availableLabel(available, origin.assetId) : undefined,
    error: input.error,
    submitAvailability: valid ? "enabled" : "disabled",
    submit: () => {
      if (!selection || !origin.complete) return;
      const portfolioId = selection.portfolio.id;
      input.submit(({ amount, scope }) => {
        funnels.sell.amountEntered(amount);
        if (!hasBankAccount) funnels.sell.blocked(SELL_BLOCK_REASONS.MISSING_BANK_DATA);
        onContinue({
          source: WITHDRAWAL_KIND.PORTFOLIO,
          portfolioId,
          portfolioSource: origin.origin,
          assetId: origin.assetId,
          amount,
          scope,
          view: hasBankAccount ? WITHDRAW_VIEW.SUMMARY : WITHDRAW_VIEW.BANK,
        });
      });
    },
  } as const;
}

export type WithdrawOperationModel = ReturnType<typeof useWithdrawOperation>;
