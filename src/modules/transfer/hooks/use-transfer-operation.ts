import { SELL_OPTION, useEnsureLowRiskPortfolio, type SellOption } from "@racional/api/transfers";
import type { WithdrawalScope } from "@racional/api/withdrawals";
import { Currency, formatCurrency } from "@racional/ui";
import {
  useTransferDestination,
  type TransferTarget,
} from "@/modules/transfer/hooks/use-transfer-destination";
import { useSellOrigin } from "@/modules/withdraw/hooks/use-sell-origin";
import type { PortfolioSelection } from "@/modules/withdraw/hooks/use-withdraw-operation";
import { toSelectOption } from "@/modules/portfolios/utils/select-options";
import { TOAST_TONE } from "@/modules/toast/constants/toast";
import { showToast } from "@/modules/toast/store/toast.store";
import {
  DESTINATION_COPY,
  TRANSFER_DESTINATION,
  TRANSFER_SOURCE,
  TRANSFER_VIEW,
  type TransferSearch,
} from "@/modules/transfer/constants/transfer";
import { sellOptionItems } from "@/modules/transfer/utils/sell-option-items";
import { transferAvailableFor } from "@/modules/transfer/utils/transfer-available";
import { transferAmountRules } from "@/modules/transfer/utils/transfer-amount";
import { useSellAmountForm } from "@/modules/withdraw/hooks/use-sell-amount-form";
import { availableLabel } from "@/modules/withdraw/utils/available-label";
import { sellableAssetOptions } from "@/modules/withdraw/utils/sellable-asset-options";

type TransferStepSearch = Omit<TransferSearch, "from">;

interface TransferOperationOptions {
  initial?: Pick<
    TransferSearch,
    "sellOption" | "assetId" | "amount" | "scope" | "destination" | "destinationPortfolioId"
  >;
  onContinue: (target: TransferStepSearch) => void;
}

export function useTransferOperation(
  selection: PortfolioSelection | null,
  { initial, onContinue }: TransferOperationOptions,
) {
  const lowRisk = useEnsureLowRiskPortfolio();
  const origin = useSellOrigin<SellOption>(
    initial?.sellOption ?? SELL_OPTION.ALL_ASSETS,
    SELL_OPTION.ONE_ASSET,
    initial?.assetId,
  );
  const available = selection
    ? transferAvailableFor(selection.availability, origin.origin, origin.assetId)
    : 0;
  const input = useSellAmountForm({
    rules: transferAmountRules(available, origin.origin),
    initialAmount: initial?.amount,
    initialScope: initial?.scope,
  });
  const destination = useTransferDestination(input.amount, initial);

  const assets = selection ? sellableAssetOptions(selection.portfolio, selection.availability) : [];
  const { target } = destination;
  const valid = selection !== null && origin.complete && target !== null && input.valid;

  const goToSummary = (
    portfolioId: string,
    next: TransferTarget,
    amount: number,
    scope: WithdrawalScope,
  ) =>
    onContinue({
      source: TRANSFER_SOURCE.PORTFOLIO,
      portfolioId,
      sellOption: origin.origin,
      assetId: origin.assetId,
      amount,
      scope,
      destination: next.destination,
      destinationPortfolioId: next.destinationPortfolioId,
      view: TRANSFER_VIEW.SUMMARY,
    });

  return {
    sellOption: origin.origin,
    sellOptions: selection
      ? sellOptionItems(selection.availability, assets.length).map((option) =>
          toSelectOption(
            option,
            option.value === SELL_OPTION.ONE_ASSET
              ? undefined
              : formatCurrency(
                  transferAvailableFor(selection.availability, option.value, undefined),
                  Currency.CLP,
                ),
          ),
        )
      : [],
    selectSellOption: (next: SellOption) => {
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
    destination,
    submitState: lowRisk.isPending ? "loading" : "idle",
    submitAvailability: valid ? "enabled" : "disabled",
    submit: () => {
      if (!selection || !origin.complete || target === null) return;
      const portfolioId = selection.portfolio.id;
      input.submit(({ amount, scope }) => {
        if (target.destination !== TRANSFER_DESTINATION.LOW_RISK) {
          goToSummary(portfolioId, target, amount, scope);
          return;
        }
        lowRisk.mutate(
          { initialInvestmentAmount: amount },
          {
            onSuccess: (result) =>
              goToSummary(
                portfolioId,
                { destination: target.destination, destinationPortfolioId: result.portfolioId },
                amount,
                scope,
              ),
            onError: () =>
              showToast({ title: DESTINATION_COPY.lowRiskError, tone: TOAST_TONE.NEGATIVE }),
          },
        );
      });
    },
  } as const;
}

export type TransferOperationModel = ReturnType<typeof useTransferOperation>;
