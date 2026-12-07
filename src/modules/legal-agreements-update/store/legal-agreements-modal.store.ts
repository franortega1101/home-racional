import { Store } from "@tanstack/store";
import { useSelector } from "@tanstack/react-store";
import type { LegalAgreementsUpdateSlot } from "@/modules/analytics";

export interface LegalAgreementsModalRequest {
  slot: LegalAgreementsUpdateSlot;
  successMessage?: string;
  onAccepted?: () => void;
  onDismissed?: () => void;
}

type LegalAgreementsModalOptions = Omit<LegalAgreementsModalRequest, "slot">;

const legalAgreementsModalStore = new Store<LegalAgreementsModalRequest | null>(null);

export function openLegalAgreementsModal(
  slot: LegalAgreementsUpdateSlot,
  options: LegalAgreementsModalOptions = {},
): void {
  legalAgreementsModalStore.setState(() => ({ slot, ...options }));
}

export function openLegalAgreementsReminder(): void {
  legalAgreementsModalStore.setState((current) => current ?? { slot: "reminder" });
}

export function isLegalAgreementsModalOpen(): boolean {
  return legalAgreementsModalStore.state !== null;
}

export function closeLegalAgreementsModal(): void {
  legalAgreementsModalStore.setState(() => null);
}

export function dismissLegalAgreementsModal(): void {
  const request = legalAgreementsModalStore.state;
  legalAgreementsModalStore.setState(() => null);
  request?.onDismissed?.();
}

export function closeLegalAgreementsModalUpToDate(): void {
  const request = legalAgreementsModalStore.state;
  legalAgreementsModalStore.setState(() => null);
  request?.onAccepted?.();
}

export function useLegalAgreementsModalRequest(): LegalAgreementsModalRequest | null {
  return useSelector(legalAgreementsModalStore, (request) => request);
}
