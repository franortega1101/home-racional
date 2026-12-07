import type { DataResponse } from "../../lib/http/data-response";
import type { z } from "zod";
import type { financialDataSchema, updateFinancialDataInputSchema } from "./schemas";

export type FinancialData = z.infer<typeof financialDataSchema>;

export type UpdateFinancialDataInput = z.infer<typeof updateFinancialDataInputSchema>;

export type FinancialDataResponse = DataResponse<FinancialData>;

export interface UpdateFinancialDataResponse {
  message: string;
  timestamp: string;
}
