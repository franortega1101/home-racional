import { LEGAL_AGREEMENTS_UPDATE_APP_ROUTE } from "@/modules/legal-agreements-update/constants/legal-agreements-update";
import { openLegalAgreementsModal } from "@/modules/legal-agreements-update/store/legal-agreements-modal.store";

export function legalAgreementsModalOpener(appPath: string): (() => void) | null {
  return appPath === LEGAL_AGREEMENTS_UPDATE_APP_ROUTE
    ? () => openLegalAgreementsModal("banner")
    : null;
}
