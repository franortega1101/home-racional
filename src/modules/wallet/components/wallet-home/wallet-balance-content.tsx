import { useWalletSummary } from "@racional/api/wallet";
import { Amount } from "@racional/ui";

export function WalletBalanceContent() {
  const { data } = useWalletSummary();

  return (
    <Amount value={data.buyingPowerFormatted} size="medium" />
  );
}
