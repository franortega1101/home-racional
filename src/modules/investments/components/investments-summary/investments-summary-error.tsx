import type { FallbackProps } from "react-error-boundary";
import { Button, Text } from "@racional/ui";
import {
  RETRY_LABEL,
  SUMMARY_ERROR_MESSAGE,
} from "@/modules/investments/constants/investment-views";

export function InvestmentsSummaryError({ resetErrorBoundary }: FallbackProps) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-6">
      <Text as="p" size="medium" variant="secondary">
        {SUMMARY_ERROR_MESSAGE}
      </Text>
      <Button variant="secondary" size="small" onClick={resetErrorBoundary}>
        {RETRY_LABEL}
      </Button>
    </div>
  );
}
