import type { DataResponse } from "../../lib/http/data-response";
import type { z } from "zod";
import type {
  liveStockPositionsSchema,
  positionDetailSchema,
  positionPurchaseSchema,
  positionSchema,
  stockPositionsSchema,
} from "./schemas";

export type Position = z.infer<typeof positionSchema>;

export type StockPositionsPayload = z.infer<typeof stockPositionsSchema>;

export type StockPositionsResponse = DataResponse<StockPositionsPayload>;

export type LiveStockPositionsPayload = z.infer<typeof liveStockPositionsSchema>;

export type PositionPurchase = z.infer<typeof positionPurchaseSchema>;

export type PositionDetail = z.infer<typeof positionDetailSchema>;

export type PositionDetailResponse = DataResponse<PositionDetail>;
