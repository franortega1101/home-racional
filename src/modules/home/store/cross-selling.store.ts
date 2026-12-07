import { createDismissedStore } from "@/lib/dismissed-store";
import { CROSS_SELLING_DISMISSED_STORAGE_KEY } from "@/lib/storage-keys";
import type { CrossSellingProduct } from "@/modules/home/constants/cross-selling";

const store = createDismissedStore(CROSS_SELLING_DISMISSED_STORAGE_KEY);

export function dismissCrossSelling(product: CrossSellingProduct): void {
  store.dismiss(product);
}

export function useCrossSellingDismissed(product: CrossSellingProduct): boolean {
  return store.useIsDismissed()(product);
}
