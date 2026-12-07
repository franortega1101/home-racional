import type { z } from "zod";
import type { stocksAccountSchema } from "./schemas";

export type StocksAccount = z.infer<typeof stocksAccountSchema>;
