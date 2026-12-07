import type { PortfolioDetail, PortfolioPosition } from "@racional/api/portfolios";
import {
  PORTFOLIO_WITHDRAWAL_SOURCE,
  type PortfolioWithdrawalSource,
} from "@racional/api/withdrawals";
import { CASH_ASSET_ID } from "@/modules/portfolios/constants/portfolios";
import {
  BREAKDOWN_NEGLIGIBLE_CLP,
  CASH_ADDENDUM_MIN_CLP,
  PORTFOLIO_SUMMARY_COPY,
} from "@/modules/withdraw/constants/withdraw";

export interface BreakdownItem {
  assetId: string;
  assetName: string;
  label: string;
  amount: number;
}

export interface PortfolioBreakdown {
  items: BreakdownItem[];
  cashAmount: number;
}

const EMPTY_BREAKDOWN: PortfolioBreakdown = { items: [], cashAmount: 0 };

function assetLabel(asset: PortfolioPosition): string {
  if (asset.assetId === CASH_ASSET_ID) return PORTFOLIO_SUMMARY_COPY.cashLabel;
  return asset.assetName ? `${asset.assetName} (${asset.assetId})` : asset.assetId;
}

export function sellableAssets(portfolio: PortfolioDetail): PortfolioPosition[] {
  return portfolio.composition.filter(
    (asset) => asset.assetId !== CASH_ASSET_ID && asset.amountOfShares > 0,
  );
}

export function portfolioBreakdown(
  portfolio: PortfolioDetail,
  amount: number,
  source: PortfolioWithdrawalSource,
  assetId: string | undefined,
): PortfolioBreakdown {
  if (amount <= 0) return EMPTY_BREAKDOWN;
  if (source === PORTFOLIO_WITHDRAWAL_SOURCE.CASH) {
    return {
      items: [
        {
          assetId: CASH_ASSET_ID,
          assetName: PORTFOLIO_SUMMARY_COPY.cashLabel,
          label: PORTFOLIO_SUMMARY_COPY.cashLabel,
          amount,
        },
      ],
      cashAmount: 0,
    };
  }
  if (source === PORTFOLIO_WITHDRAWAL_SOURCE.ASSET) {
    const asset = portfolio.composition.find((position) => position.assetId === assetId);
    if (!asset) return EMPTY_BREAKDOWN;
    return {
      items: [
        {
          assetId: asset.assetId,
          assetName: asset.assetName ?? asset.assetId,
          label: assetLabel(asset),
          amount,
        },
      ],
      cashAmount: 0,
    };
  }
  if (portfolio.totalAmount <= 0) return EMPTY_BREAKDOWN;

  const share = (position: PortfolioPosition) =>
    (amount * position.amount) / portfolio.totalAmount;
  const items = portfolio.composition
    .filter((position) => position.assetId !== CASH_ASSET_ID)
    .map((position) => ({
      assetId: position.assetId,
      assetName: position.assetName ?? position.assetId,
      label: assetLabel(position),
      amount: share(position),
    }))
    .filter((item) => item.amount >= BREAKDOWN_NEGLIGIBLE_CLP);
  const cash = portfolio.composition.find((position) => position.assetId === CASH_ASSET_ID);
  const cashAmount = cash ? share(cash) : 0;

  return { items, cashAmount: cashAmount >= CASH_ADDENDUM_MIN_CLP ? cashAmount : 0 };
}
