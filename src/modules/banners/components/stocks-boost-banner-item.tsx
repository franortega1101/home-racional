import type { AlertBanner, BannerPlacement } from "@racional/api/banners";
import { Banner } from "@racional/ui";
import { useStocksBoostBanner } from "@/modules/banners/hooks/use-stocks-boost-banner";
import { BoostModal } from "@/modules/stocks-boost/components/boost-modal";

export interface StocksBoostBannerItemProps {
  banner: AlertBanner;
  placement: BannerPlacement;
}

export function StocksBoostBannerItem({ banner, placement }: StocksBoostBannerItemProps) {
  const boost = useStocksBoostBanner(banner, placement);

  if (boost.activated) return null;

  return (
    <>
      <Banner
        variant="alert"
        tone={banner.content.variant ?? "info"}
        title={banner.content.title}
        description={banner.content.message}
        actionLabel={banner.content.actionLabel}
        onAction={boost.activate}
        onPress={boost.activate}
        onClose={boost.dismiss}
      />
      <BoostModal
        state={boost.termsState}
        {...boost.links}
        confirming={boost.confirming}
        onConfirm={boost.confirm}
        onDismiss={boost.closeTerms}
      />
    </>
  );
}
