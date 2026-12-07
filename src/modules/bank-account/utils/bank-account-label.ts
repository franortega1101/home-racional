import type { FinancialData } from "@racional/api/bank-data";

const VISIBLE_DIGITS = 4;

export function bankAccountLabel(data: FinancialData): string | null {
  if (!data.bankName || !data.accountTypeName || !data.accountNumber) return null;
  return `${data.accountTypeName} ••${data.accountNumber.slice(-VISIBLE_DIGITS)}, ${data.bankName}`;
}
