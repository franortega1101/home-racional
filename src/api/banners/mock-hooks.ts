import type { BannerPlacement } from "./banners-constants";
import { bannersFor } from "@/scenario/data";
import { mockMutation, useScenarioData } from "@/scenario/hooks";

export function useBanners(placement: BannerPlacement) {
  return useScenarioData((state) => bannersFor(state, placement), [placement]);
}

export function useDismissBanner() {
  return mockMutation();
}
