import type { DataResponse } from "../../lib/http/data-response";
import type { z } from "zod";
import type { walletSummarySchema } from "./schemas";

export type WalletSummary = z.infer<typeof walletSummarySchema>;

export type WalletSummaryResponse = DataResponse<WalletSummary>;
