import { CAMPAIGN_APP_ROUTE } from "@/modules/pro-portfolios-campaign/constants/pro-portfolios-campaign";
import { openCampaignModal } from "@/modules/pro-portfolios-campaign/store/campaign-modal.store";

export function campaignModalOpener(appPath: string): (() => void) | null {
  return appPath === CAMPAIGN_APP_ROUTE ? () => openCampaignModal("banner") : null;
}
