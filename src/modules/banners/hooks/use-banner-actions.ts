import { useNavigate } from "@tanstack/react-router";
import {
  BANNER_ACTION_KIND,
  BANNER_ID,
  SERVER_DISMISSABLE_BANNER_IDS,
  useDismissBanner,
  type Banner,
  type BannerPlacement,
} from "@racional/api/banners";
import {
  analytics,
  BANNER_EVENTS,
  DEPOSIT_SOURCES,
  impressions,
  track,
  useOnRendered,
} from "@/modules/analytics";
import { dismissBannerLocally } from "@/modules/banners/store/dismissed-banners.store";
import { bannerModalOpener } from "@/modules/banners/utils/banner-modal-opener";
import { toWebPath } from "@/modules/banners/utils/banner-route";
import { useDepositEntry } from "@/modules/deposit/hooks/use-deposit-entry";
import { stockLendingBannerPromotion } from "@/modules/stocks-boost/utils/stock-lending-analytics";

export function useBannerActions(banner: Banner, placement: BannerPlacement) {
  const navigate = useNavigate();
  const goToDeposit = useDepositEntry(DEPOSIT_SOURCES.ALERT_BANNER);
  const dismissOnServer = useDismissBanner();
  const route =
    banner.id !== BANNER_ID.DAYS_WITHOUT_DEPOSITS &&
    banner.action.kind === BANNER_ACTION_KIND.ROUTE
      ? toWebPath(banner.action.value)
      : null;
  const openModal =
    banner.action.kind === BANNER_ACTION_KIND.ROUTE ? bannerModalOpener(banner.action.value) : null;
  const properties = { banner_id: banner.id, banner_type: banner.type, source: placement };
  const promotion =
    banner.id === BANNER_ID.STOCKS_BOOST
      ? stockLendingBannerPromotion(placement)
      : {
          promotion_id: banner.id,
          creative_name: banner.type,
          creative_slot: placement,
          items: [{ item_id: banner.id }],
        };
  const impressionKey = `${placement}:${banner.id}`;
  const viewed = useOnRendered(impressionKey, () => {
    if (!impressions.markSeen(impressionKey)) return;
    window.setTimeout(() => track("view_promotion", promotion), 0);
  });
  const pressed = () => track("select_promotion", promotion);

  return {
    route,
    viewed,
    trackPress: pressed,
    press: () => {
      pressed();
      if (banner.id === BANNER_ID.DAYS_WITHOUT_DEPOSITS) {
        void goToDeposit();
        return;
      }
      if (banner.action.kind === BANNER_ACTION_KIND.EXTERNAL) {
        window.open(banner.action.value, "_blank", "noopener,noreferrer");
        return;
      }
      if (openModal) {
        openModal();
        return;
      }
      if (route) void navigate({ href: route });
    },
    dismiss: () => {
      analytics.track(BANNER_EVENTS.DISMISSED, properties);
      dismissBannerLocally(banner.id);
      if (SERVER_DISMISSABLE_BANNER_IDS.includes(banner.id)) dismissOnServer.mutate(banner.id);
    },
  };
}
