import {
  BANNER_ACTION_KIND,
  BANNER_ID,
  BANNER_TYPE,
  type Banner as BannerModel,
  type BannerPlacement,
} from "@racional/api/banners";
import { Link } from "@tanstack/react-router";
import { Banner, Icon } from "@racional/ui";
import {
  PRO_BANNER_BADGE,
  SUBSCRIPTION_BANNER_ID_PREFIXES,
} from "@/modules/banners/constants/banners";
import { useBannerActions } from "@/modules/banners/hooks/use-banner-actions";
import { ProCheckboxBannerItem } from "./pro-checkbox-banner-item";
import { StocksBoostBannerItem } from "./stocks-boost-banner-item";

export interface BannerItemProps {
  banner: BannerModel;
  placement: BannerPlacement;
}

export function BannerItem({ banner, placement }: BannerItemProps) {
  const { route, press, dismiss, trackPress, viewed } = useBannerActions(banner, placement);
  const hasAction = banner.action.kind !== BANNER_ACTION_KIND.NONE;

  const content = (() => {
    switch (banner.type) {
      case BANNER_TYPE.CAMPAIGN:
        if (route) {
          return (
            <Banner
              variant="campaign"
              {...banner.content}
              render={<Link to={route} onClick={trackPress} />}
            />
          );
        }
        return <Banner variant="campaign" {...banner.content} onPress={press} />;
      case BANNER_TYPE.PRO_CTA: {
        const dismissible = banner.content.dismissible !== false;
        return (
          <Banner
            variant="pro"
            badgeSrc={PRO_BANNER_BADGE}
            title={banner.content.title}
            message={banner.content.message}
            actionLabel={banner.content.actionLabel}
            onAction={hasAction && banner.content.actionLabel ? press : undefined}
            onPress={hasAction && !banner.content.actionLabel ? press : undefined}
            onClose={dismissible ? dismiss : undefined}
            trailing={
              dismissible ? undefined : (
                <span className="flex items-center pr-3">
                  <Icon name="chevronRight" size="sm" tone="primary" />
                </span>
              )
            }
          />
        );
      }
      case BANNER_TYPE.PRO_CHECKBOX:
        return <ProCheckboxBannerItem banner={banner} placement={placement} />;
      case BANNER_TYPE.ALERT: {
        if (banner.id === BANNER_ID.STOCKS_BOOST) {
          return <StocksBoostBannerItem banner={banner} placement={placement} />;
        }
        const isSubscription = SUBSCRIPTION_BANNER_ID_PREFIXES.some((prefix) =>
          banner.id.startsWith(prefix),
        );
        return (
          <Banner
            variant="alert"
            tone={banner.content.variant ?? (isSubscription ? "error" : "info")}
            title={banner.content.title}
            description={banner.content.message}
            actionLabel={banner.content.actionLabel}
            onAction={press}
            onPress={press}
            onClose={banner.content.dismissible === false ? undefined : dismiss}
          />
        );
      }
    }
  })();

  return <div ref={viewed}>{content}</div>;
}
