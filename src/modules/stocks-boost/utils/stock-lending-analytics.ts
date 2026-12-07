import type { BannerPlacement } from "@racional/api/banners";
import {
  STOCK_LENDING_PROMOTION_ID,
  track,
  type StockLendingEntryPoint,
  type StockLendingPromotion,
} from "@/modules/analytics";

const STOCK_LENDING_ITEMS = [{ item_id: STOCK_LENDING_PROMOTION_ID }] as const;

export const STOCK_LENDING_REMINDER_PROMOTION = {
  promotion_id: STOCK_LENDING_PROMOTION_ID,
  creative_name: "stocks_boost_modal",
  creative_slot: "reminder",
  items: STOCK_LENDING_ITEMS,
} as const satisfies StockLendingPromotion;

export function stockLendingBannerPromotion(placement: BannerPlacement): StockLendingPromotion {
  return {
    promotion_id: STOCK_LENDING_PROMOTION_ID,
    creative_name: "stocks_boost_banner",
    creative_slot: placement,
    items: STOCK_LENDING_ITEMS,
  };
}

export const stockLendingAnalytics = {
  enrolled: (entryPoint: StockLendingEntryPoint) =>
    track("stock_lending_enroll_complete", { entry_point: entryPoint }),
  enrollFailed: (entryPoint: StockLendingEntryPoint) =>
    track("stock_lending_enroll_fail", { entry_point: entryPoint, error_code: "unknown" }),
  declinedInOnboarding: () => track("stock_lending_enroll_cancel", { entry_point: "onboarding" }),
  unenrolled: () => track("stock_lending_unenroll_complete", { entry_point: "settings" }),
  unenrollFailed: () =>
    track("stock_lending_unenroll_fail", { entry_point: "settings", error_code: "unknown" }),
  promotionViewed: (promotion: StockLendingPromotion) => track("view_promotion", promotion),
  promotionSelected: (promotion: StockLendingPromotion) => track("select_promotion", promotion),
};
