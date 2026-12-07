import { Button, Text } from "@racional/ui";
import { DEPOSIT_BANNER_COPY } from "@/modules/movements/constants/deposit-banner";
import type { usePendingDeposits } from "@/modules/movements/hooks/use-pending-deposits";

type PendingDeposit = ReturnType<typeof usePendingDeposits>["deposits"][number];

export function DepositBannerRows({ deposits }: { deposits: PendingDeposit[] }) {
  return (
    <div className="flex flex-col gap-3">
      {deposits.map((deposit) => (
        <div key={deposit.id} className="flex items-center justify-between gap-2">
          <Text size="small" variant="secondary">
            {DEPOSIT_BANNER_COPY.single.title(deposit.amountFormatted)}
          </Text>
          <Button variant="tertiary" size="xsmall" onClick={() => void deposit.distribute()}>
            {DEPOSIT_BANNER_COPY.single.action}
          </Button>
        </div>
      ))}
    </div>
  );
}
