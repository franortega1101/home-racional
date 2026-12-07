import {
  PORTFOLIO_WITHDRAWAL_SOURCE,
  type PortfolioAvailability,
  type PortfolioWithdrawalSource,
} from "@racional/api/withdrawals";
import { PORTFOLIO_SOURCE_COPY } from "@/modules/withdraw/constants/withdraw";

export interface PortfolioSourceOption {
  value: PortfolioWithdrawalSource;
  title: string;
  subtitle: string;
}

export function portfolioSourceOptions(
  availability: PortfolioAvailability,
  assetCount: number,
): PortfolioSourceOption[] {
  const options: PortfolioSourceOption[] = [
    {
      value: PORTFOLIO_WITHDRAWAL_SOURCE.WHOLE,
      title: PORTFOLIO_SOURCE_COPY.whole.title,
      subtitle: PORTFOLIO_SOURCE_COPY.whole.subtitle,
    },
    {
      value: PORTFOLIO_WITHDRAWAL_SOURCE.ASSET,
      title: PORTFOLIO_SOURCE_COPY.asset.title,
      subtitle: PORTFOLIO_SOURCE_COPY.asset.subtitle(assetCount),
    },
  ];
  if (availability.availableCashExcess > 0) {
    options.push({
      value: PORTFOLIO_WITHDRAWAL_SOURCE.CASH,
      title: PORTFOLIO_SOURCE_COPY.cash.title,
      subtitle: PORTFOLIO_SOURCE_COPY.cash.subtitle,
    });
  }
  return options;
}
