import { useState } from "react";
import { Banner } from "@racional/ui";
import { DEPOSIT_BANNER_COPY } from "@/modules/movements/constants/deposit-banner";
import { useLivePendingMovements } from "@/modules/movements/hooks/use-live-movements";
import { usePendingDeposits } from "@/modules/movements/hooks/use-pending-deposits";
import { DepositBannerRows } from "./deposit-banner-rows";

export function DepositBannerContent() {
  const movements = useLivePendingMovements();
  const { deposits } = usePendingDeposits(movements);
  const [dismissedId, setDismissedId] = useState<string | null>(null);

  if (deposits.length === 0) return null;

  if (deposits.length > 1) {
    return (
      <Banner variant="dropdown" tone="info" title={DEPOSIT_BANNER_COPY.multipleTitle(deposits.length)}>
        <DepositBannerRows deposits={deposits} />
      </Banner>
    );
  }

  const [deposit] = deposits;
  if (!deposit || deposit.id === dismissedId) return null;
  const copy = deposit.isPrize ? DEPOSIT_BANNER_COPY.prize : DEPOSIT_BANNER_COPY.single;

  return (
    <Banner
      variant="alert"
      tone="info"
      title={copy.title(deposit.amountFormatted)}
      description={copy.description}
      actionLabel={copy.action}
      onAction={() => void deposit.distribute()}
      onClose={() => setDismissedId(deposit.id)}
    />
  );
}
