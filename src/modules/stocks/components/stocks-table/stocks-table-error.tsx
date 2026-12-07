import type { FallbackProps } from "react-error-boundary";
import { Button, Text } from "@racional/ui";
import { STOCKS_COPY } from "@/modules/stocks/constants/stocks";

export function StocksTableError({ resetErrorBoundary }: FallbackProps) {
  return (
    <div className="flex items-center justify-between gap-3 pt-4">
      <Text as="p" size="small" variant="secondary">
        {STOCKS_COPY.error}
      </Text>
      <Button variant="secondary" size="small" onClick={resetErrorBoundary}>
        {STOCKS_COPY.retry}
      </Button>
    </div>
  );
}
