import { MIN_TRANSFER_CLP } from "@racional/api/transfers";
import type { UserStatus } from "@racional/api/user-status";
import {
  DESTINATION_COPY,
  TRANSFER_DESTINATION,
  type TransferDestination,
} from "@/modules/transfer/constants/transfer";

export interface DestinationOption {
  value: TransferDestination;
  title: string;
  subtitle: string;
}

export function destinationOptions(
  status: UserStatus,
  amount: number,
  portfolioCount: number,
): DestinationOption[] {
  const options: DestinationOption[] = [];
  if (status.drivewealthAccess !== false && amount >= MIN_TRANSFER_CLP) {
    options.push({ value: TRANSFER_DESTINATION.WALLET, ...DESTINATION_COPY.wallet });
  }
  options.push({
    value: TRANSFER_DESTINATION.PORTFOLIO,
    title: DESTINATION_COPY.portfolio.title,
    subtitle: DESTINATION_COPY.portfolio.subtitle(portfolioCount),
  });
  options.push({ value: TRANSFER_DESTINATION.LOW_RISK, ...DESTINATION_COPY.lowRisk });
  return options;
}
