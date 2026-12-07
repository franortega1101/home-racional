import { useState } from "react";
import { usePortfolios } from "@racional/api/portfolios";
import { useUserStatus } from "@racional/api/user-status";
import { portfolioTotalOptions } from "@/modules/portfolios/utils/portfolio-amount-options";
import { toSelectOption } from "@/modules/portfolios/utils/select-options";
import {
  TRANSFER_DESTINATION,
  type TransferDestination,
  type TransferSearch,
} from "@/modules/transfer/constants/transfer";
import { destinationOptions } from "@/modules/transfer/utils/destination-options";

export interface TransferTarget {
  destination: TransferDestination;
  destinationPortfolioId?: string;
}

type InitialDestination = Pick<TransferSearch, "destination" | "destinationPortfolioId">;

function transferTarget(
  destination: TransferDestination | undefined,
  portfolioId: string | undefined,
): TransferTarget | null {
  if (destination === undefined) return null;
  if (destination !== TRANSFER_DESTINATION.PORTFOLIO) return { destination };
  return portfolioId === undefined ? null : { destination, destinationPortfolioId: portfolioId };
}

export function useTransferDestination(amount: number, initial?: InitialDestination) {
  const { data: list } = usePortfolios();
  const { data: status } = useUserStatus();
  const [destination, setDestination] = useState(initial?.destination);
  const [portfolioId, setPortfolioId] = useState(initial?.destinationPortfolioId);

  const portfolios = portfolioTotalOptions(list.portfolios);
  const options = destinationOptions(status, amount, portfolios.length);
  const selected = options.find((option) => option.value === destination)?.value;

  return {
    value: selected ?? "",
    options: options.map((option) => toSelectOption(option)),
    select: (next: TransferDestination) => {
      setDestination(next);
      setPortfolioId(undefined);
    },
    portfolios: selected === TRANSFER_DESTINATION.PORTFOLIO ? portfolios : null,
    portfolioId: portfolioId ?? "",
    selectPortfolio: setPortfolioId,
    target: transferTarget(selected, portfolioId),
  } as const;
}
