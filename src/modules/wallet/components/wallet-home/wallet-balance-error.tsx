import type { FallbackProps } from "react-error-boundary";
import { Button, Text } from "@racional/ui";
import {
  RETRY_LABEL,
  WALLET_ERROR_MESSAGE,
} from "@/modules/wallet/constants/wallet-home";

export function WalletBalanceError({ resetErrorBoundary }: FallbackProps) {
  return (
    <div className="flex items-center gap-2">
      <Text as="span" size="small" variant="tertiary">
        {WALLET_ERROR_MESSAGE}
      </Text>
      <Button variant="secondary" size="xsmall" onClick={resetErrorBoundary}>
        {RETRY_LABEL}
      </Button>
    </div>
  );
}
