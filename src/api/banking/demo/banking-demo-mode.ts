let bankingDemo = false;

export function setBankingDemo(enabled: boolean): void {
  bankingDemo = enabled;
}

export function isBankingDemo(): boolean {
  return bankingDemo;
}
