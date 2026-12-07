import { BANNER_PLACEMENT } from "@racional/api/banners";
import { WITHDRAWAL_ERROR_SCREEN } from "@racional/api/withdrawals";
import { BannersSection } from "@/modules/banners/components/banners-section";
import { WithdrawalErrorBanner } from "@/modules/withdraw/components/withdrawal-error-banner";

export function HomeAlerts() {
  return (
    <>
      <BannersSection placement={BANNER_PLACEMENT.HOME} />
      <WithdrawalErrorBanner screen={WITHDRAWAL_ERROR_SCREEN.HOME} />
    </>
  );
}
