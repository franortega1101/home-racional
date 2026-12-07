const NON_DIGITS = /\D/g;
const NON_AMOUNT_CHARS = /[^\d.,]/g;
const DECIMAL_SEPARATOR = /[.,]/;
const INPUT_DECIMAL_SEPARATOR = ",";

export function digitsOnly(raw: string): string {
  return raw.replace(NON_DIGITS, "");
}

export function decimalInput(raw: string, maxDecimals: number): string {
  const [integer = "", ...decimals] = raw.replace(NON_AMOUNT_CHARS, "").split(DECIMAL_SEPARATOR);
  if (decimals.length === 0) return integer;
  return `${integer}${INPUT_DECIMAL_SEPARATOR}${decimals.join("").slice(0, maxDecimals)}`;
}

export function parseAmount(value: string): number {
  const parsed = Number(value.replace(INPUT_DECIMAL_SEPARATOR, "."));
  return Number.isFinite(parsed) ? parsed : 0;
}

export function amountToInput(amount: number): string {
  return String(amount).replace(".", INPUT_DECIMAL_SEPARATOR);
}
