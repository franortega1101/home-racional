import type { z } from "zod";
import type {
  createTransferInputSchema,
  createTransferResultSchema,
  ensureLowRiskInputSchema,
  ensureLowRiskResultSchema,
  transferInputSchema,
  transferPreviewSchema,
} from "./schemas";

export type TransferInput = z.infer<typeof transferInputSchema>;

export type CreateTransferInput = z.infer<typeof createTransferInputSchema>;

export type TransferPreview = z.infer<typeof transferPreviewSchema>;

export type TransferPreviewAsset = TransferPreview["sellBreakdown"][number];

export type TransferDisclaimer = NonNullable<TransferPreview["disclaimers"]>[number];

export type CreateTransferResult = z.infer<typeof createTransferResultSchema>;

export type EnsureLowRiskInput = z.infer<typeof ensureLowRiskInputSchema>;

export type EnsureLowRiskResult = z.infer<typeof ensureLowRiskResultSchema>;

