import { clearDismissedBannersLocally } from "@/modules/banners/store/dismissed-banners.store";

// Al cambiar los toggles de banners, vuelven a aparecer los que se hayan cerrado con la X.
export function clearDismissedBanners(): void {
  clearDismissedBannersLocally();
}
