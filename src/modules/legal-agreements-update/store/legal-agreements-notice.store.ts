import { Store } from "@tanstack/store";
import { useSelector } from "@tanstack/react-store";
import type { LegalAgreementsUpdateNotice } from "@racional/api/legal-agreements-update";
import type { LegalAgreementsNoticeContext } from "@/modules/analytics";

export interface LegalAgreementsNoticeRequest {
  context: LegalAgreementsNoticeContext;
  notice: LegalAgreementsUpdateNotice;
  proceed: () => void;
  stay?: () => void;
}

export interface ShownLegalAgreementsNotice extends LegalAgreementsNoticeRequest {
  viewKey: string;
}

const legalAgreementsNoticeStore = new Store<ShownLegalAgreementsNotice | null>(null);

let shownCount = 0;

export function showLegalAgreementsNotice(request: LegalAgreementsNoticeRequest): void {
  shownCount += 1;
  const viewKey = `${request.notice.id}:${request.context}:${shownCount}`;
  legalAgreementsNoticeStore.setState(() => ({ ...request, viewKey }));
}

export function closeLegalAgreementsNotice(): void {
  legalAgreementsNoticeStore.setState(() => null);
}

export function isLegalAgreementsNoticeOpen(): boolean {
  return legalAgreementsNoticeStore.state !== null;
}

export function useLegalAgreementsNoticeRequest(): ShownLegalAgreementsNotice | null {
  return useSelector(legalAgreementsNoticeStore, (request) => request);
}
