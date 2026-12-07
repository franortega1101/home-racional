import { CorporateActionNotCachedError } from "@racional/api/movements";
import { apiErrorMessage } from "@/modules/errors/utils/api-error-message";
import {
  MOVEMENT_DETAIL_COPY,
  MOVEMENT_DETAIL_ERROR_COPY_BY_CODE,
} from "@/modules/movements/constants/movements";

export function movementDetailErrorMessage(error: Error): string {
  if (error instanceof CorporateActionNotCachedError) return MOVEMENT_DETAIL_COPY.errorBody;
  return apiErrorMessage(error, MOVEMENT_DETAIL_ERROR_COPY_BY_CODE, MOVEMENT_DETAIL_COPY.errorBody);
}
