import { BANNER_PLACEMENT } from "@racional/api/banners";
import { Carousel } from "@racional/ui";
import { PROMO_BANNERS_LABEL } from "@/modules/banners/constants/banners";
import { useVisibleBanners } from "@/modules/banners/hooks/use-visible-banners";
import { BannerItem } from "./banner-item";

export function PromoBannersContent() {
  const visible = useVisibleBanners(BANNER_PLACEMENT.HOME_PROMO);
  const [single] = visible;

  if (!single) return null;

  if (visible.length === 1) {
    return <BannerItem banner={single} placement={BANNER_PLACEMENT.HOME_PROMO} />;
  }

  return (
    <Carousel ariaLabel={PROMO_BANNERS_LABEL} layout="paged">
      {visible.map((banner) => (
        <Carousel.Slide key={banner.id}>
          <BannerItem banner={banner} placement={BANNER_PLACEMENT.HOME_PROMO} />
        </Carousel.Slide>
      ))}
    </Carousel>
  );
}
