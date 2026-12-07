import { SEARCH_ASSET_TYPE } from "@racional/api/unified-search";
import type { ItemCategory } from "@/modules/analytics/catalog/events";

const ITEM_CATEGORY_BY_ASSET_TYPE = new Map<string, ItemCategory>([
  [SEARCH_ASSET_TYPE.EQUITY, "stock"],
  [SEARCH_ASSET_TYPE.ETF, "etf"],
]);

export function itemCategoryOf(type: string | null | undefined): ItemCategory | undefined {
  return type ? ITEM_CATEGORY_BY_ASSET_TYPE.get(type) : undefined;
}
