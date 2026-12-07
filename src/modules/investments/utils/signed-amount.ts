export function signedAmount(amount: number, amountFormatted: string): string {
  if (amount < 0 || amountFormatted.startsWith("+") || amountFormatted.startsWith("-")) {
    return amountFormatted;
  }
  return `+${amountFormatted}`;
}
