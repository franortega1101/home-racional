const DATA = { bankId: null, bankName: null, accountTypeId: null, accountTypeName: null, accountNumber: null };

export function useFinancialData() {
  return { data: DATA, isPending: false };
}
