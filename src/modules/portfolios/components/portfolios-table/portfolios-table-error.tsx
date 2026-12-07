import type { FallbackProps } from "react-error-boundary";
import { Button, Text } from "@racional/ui";
import { PORTFOLIOS_COPY } from "@/modules/portfolios/constants/portfolios";

export function PortfoliosTableError({ resetErrorBoundary }: FallbackProps) {
  return (
    <div className="flex items-center justify-between gap-3 pt-4">
      <Text as="p" size="small" variant="secondary">
        {PORTFOLIOS_COPY.error}
      </Text>
      <Button variant="secondary" size="small" onClick={resetErrorBoundary}>
        {PORTFOLIOS_COPY.retry}
      </Button>
    </div>
  );
}
