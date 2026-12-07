import type { WithdrawalErrorScreen } from "@racional/api/withdrawals";
import { Button, Icon, IconButton, Text } from "@racional/ui";
import { WITHDRAWAL_ERROR_BANNER_COPY } from "@/modules/withdraw/constants/withdraw";
import { useWithdrawalErrorBanner } from "@/modules/withdraw/hooks/use-withdrawal-error-banner";

interface WithdrawalErrorBannerContentProps {
  screen: WithdrawalErrorScreen;
}

export function WithdrawalErrorBannerContent({ screen }: WithdrawalErrorBannerContentProps) {
  const { banner, goUpdateBankData, dismiss } = useWithdrawalErrorBanner(screen);

  if (!banner) return null;

  return (
    <div className="flex items-start gap-3 rounded-2xl border border-border-primary bg-background-secondary px-4 py-3">
      <Icon name="circleAlert" size="sm" tone="negative" />
      <div className="flex flex-1 flex-col items-start gap-2">
        <Text size="small">{banner.title}</Text>
        <Text size="xsmall" variant="secondary">
          {banner.description}
        </Text>
        <Button size="xsmall" variant="secondary" onClick={goUpdateBankData}>
          {WITHDRAWAL_ERROR_BANNER_COPY.action}
        </Button>
      </div>
      <IconButton
        icon="close"
        iconSize="sm"
        variant="plain"
        aria-label={WITHDRAWAL_ERROR_BANNER_COPY.dismiss}
        onClick={dismiss}
      />
    </div>
  );
}
