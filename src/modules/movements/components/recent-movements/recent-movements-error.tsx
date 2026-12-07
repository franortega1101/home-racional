import type { FallbackProps } from "react-error-boundary";
import { Text, TextLink } from "@racional/ui";
import {
  RECENT_MOVEMENTS_ERROR_MESSAGE,
  RECENT_MOVEMENTS_RETRY_LABEL,
} from "@/modules/movements/constants/movements";

export function RecentMovementsError({ resetErrorBoundary }: FallbackProps) {
  return (
    <div className="flex flex-col items-start gap-2 py-4">
      <Text size="small" variant="secondary">
        {RECENT_MOVEMENTS_ERROR_MESSAGE}
      </Text>
      <TextLink size="small" onClick={resetErrorBoundary}>
        {RECENT_MOVEMENTS_RETRY_LABEL}
      </TextLink>
    </div>
  );
}
