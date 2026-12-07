import { legalAgreementsModalOpener } from "@/modules/legal-agreements-update/utils/legal-agreements-modal-opener";
import { campaignModalOpener } from "@/modules/pro-portfolios-campaign/utils/campaign-modal-opener";

const MODAL_OPENERS = [campaignModalOpener, legalAgreementsModalOpener] as const;

export function bannerModalOpener(appPath: string): (() => void) | null {
  for (const opener of MODAL_OPENERS) {
    const open = opener(appPath);
    if (open) return open;
  }
  return null;
}
