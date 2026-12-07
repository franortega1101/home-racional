import { apiErrorCode, apiErrorStatus, isApiError } from "@racional/api/errors";
import type { EventParamsOf } from "@/modules/analytics/catalog/events";
import {
  API_MESSAGE_ERROR_CODES,
  HTTP_STATUS,
  INSUFFICIENT_FUNDS_ERROR_CODES,
} from "@/modules/errors/constants/api-error-copy";

type OrderErrorCode = EventParamsOf<"withdrawal_fail">["error_code"];

type StockOrderErrorCode = EventParamsOf<"stock_sell_fail">["error_code"];

const NON_TRADABLE_ASSET = "NON_TRADABLE_ASSET";

const EXTENDED_HOURS_PRO_REQUIRED = "EXTENDED_HOURS_PRO_REQUIRED";

function businessErrorCode(code: string | undefined): OrderErrorCode | undefined {
  if (code === undefined) return undefined;
  if (INSUFFICIENT_FUNDS_ERROR_CODES.has(code)) return "insufficient_funds";
  if (code === NON_TRADABLE_ASSET) return "non_tradable_asset";
  if (API_MESSAGE_ERROR_CODES.has(code)) return "api_error";
  return undefined;
}

export function orderErrorCode(error: Error): OrderErrorCode {
  const status = apiErrorStatus(error);
  if (!isApiError(error) || status === undefined) return "network_error";
  const business = businessErrorCode(apiErrorCode(error));
  if (business) return business;
  return status === HTTP_STATUS.BAD_REQUEST ? "validation_error" : "order_create_failed";
}

export function stockOrderErrorCode(error: Error): StockOrderErrorCode {
  return apiErrorCode(error) === EXTENDED_HOURS_PRO_REQUIRED ? "extended_hours_pro_required" : orderErrorCode(error);
}
