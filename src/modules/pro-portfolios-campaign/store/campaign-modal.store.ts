import { Store } from "@tanstack/store";
import { useSelector } from "@tanstack/react-store";
import type { ProPortfoliosCampaignSlot } from "@/modules/analytics";

const campaignModalStore = new Store<ProPortfoliosCampaignSlot | null>(null);

export function openCampaignModal(slot: ProPortfoliosCampaignSlot): void {
  campaignModalStore.setState(() => slot);
}

export function closeCampaignModal(): void {
  campaignModalStore.setState(() => null);
}

export function useCampaignModalSlot(): ProPortfoliosCampaignSlot | null {
  return useSelector(campaignModalStore, (slot) => slot);
}
