// Prototipo: sin Intercom. El soporte no se abre (mismas firmas que racional web).
export function openSupport(_fallbackUrl: string): void {}

export interface SupportHandoff {
  message: string;
  metadata?: Record<string, string>;
}

export async function openSupportWithMessage(_handoff: SupportHandoff, _fallbackUrl: string): Promise<boolean> {
  return false;
}

export function reopenSupport(_fallbackUrl: string): void {}
