import { z } from "zod";
import { ACCOUNT_NUMBER_MAX_LENGTH } from "../bank-data-constants";

const nullableText = z.string().nullable().catch(null);

export const financialDataSchema = z.object({
  bankId: nullableText,
  bankName: nullableText,
  accountTypeId: nullableText,
  accountTypeName: nullableText,
  accountNumber: nullableText,
});

export const updateFinancialDataInputSchema = z.object({
  bankId: z.string().min(1),
  accountTypeId: z.string().min(1),
  accountNumber: z.string().regex(/^\d+$/).max(ACCOUNT_NUMBER_MAX_LENGTH),
});
