import { Link } from "@tanstack/react-router";
import { useUserStatus } from "@racional/api/user-status";
import { Button, Card, Heading, Icon, Text } from "@racional/ui";
import { BUY_SOURCES } from "@/modules/analytics";
import { WALLET_HOME } from "@/modules/wallet/constants/wallet-home";
import { MASKED_AMOUNT } from "@/modules/balance-visibility/constants/balance-visibility.constants";
import { useBalanceHidden } from "@/modules/balance-visibility/store/balance-visibility.store";
import { useWalletActions } from "@/modules/wallet/hooks/use-wallet-actions";
import { WalletBalance } from "./wallet-balance";
import { stockBuyAnalytics } from "@/modules/orders/utils/order-analytics";

export function WalletHome() {
  const hidden = useBalanceHidden();
  const { goToDeposit, from } = useWalletActions();
  const { data: status } = useUserStatus();
  const canOperate = status.drivewealthAccess !== false;
  const masked = hidden || status.infoComplete === false;

  return (
    <Card>
      <Link to="/wallet" className="flex flex-col" aria-label={WALLET_HOME.open}>
        <div className="flex items-center gap-2">
          <Icon name="zap" size="sm" tone="primary" />
          <Heading as="h3">{WALLET_HOME.title}</Heading>
        </div>
        <div className="pt-3">
          {masked ? (
            <Text as="span" size="large" weight="medium">
              {MASKED_AMOUNT}
            </Text>
          ) : (
            <WalletBalance />
          )}
        </div>
      </Link>
      {canOperate ? (
        <div className="flex items-center gap-2 pt-4">
          <Button
            variant="primaryInverse"
            size="small"
            onClick={() => void goToDeposit()}
          >
            {WALLET_HOME.depositLabel}
          </Button>
          <Button
            variant="secondary"
            size="small"
            render={<Link to="/stocks" search={{ from }} />}
            onClick={() => {
              stockBuyAnalytics.begin(BUY_SOURCES.HOME_WALLET_HOME);
            }}
          >
            {WALLET_HOME.buyLabel}
          </Button>
        </div>
      ) : null}
    </Card>
  );
}
