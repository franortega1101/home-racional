import type { PortfolioDetail } from "@racional/api/portfolios";
import { Button, Currency, formatCurrency, Heading, Modal, Text } from "@racional/ui";
import { DEPOSIT_SOURCES } from "@/modules/analytics";
import { useDepositEntry } from "@/modules/deposit/hooks/use-deposit-entry";
import { GoalProgressRing } from "@/modules/portfolios/components/goal-progress-ring/goal-progress-ring";
import { PortfolioDetailImage } from "@/modules/portfolios/detail/components/portfolio-detail-image";
import {
  GOAL_SUMMARY_COPY,
  GOAL_SUMMARY_RING_SIZE,
  PORTFOLIO_DETAIL_COPY,
} from "@/modules/portfolios/detail/constants/portfolio-detail";
import { goalCompletedPercent } from "@/modules/portfolios/detail/utils/goal-progress";

export interface GoalSummaryModalProps {
  portfolio: PortfolioDetail;
  state: "open" | "closed";
  onClose: () => void;
  onEditGoal: () => void;
}

export function GoalSummaryModal({ portfolio, state, onClose, onEditGoal }: GoalSummaryModalProps) {
  const goToDeposit = useDepositEntry(DEPOSIT_SOURCES.PORTFOLIO_GOAL_SHEET);
  const name = portfolio.portfolioName ?? PORTFOLIO_DETAIL_COPY.fallbackName;
  const progress = portfolio.goalProgress ?? 0;
  const remaining = Math.max(0, (portfolio.goalAmount ?? 0) - portfolio.totalAmount);
  const rows = [
    { label: GOAL_SUMMARY_COPY.saved, value: portfolio.accumulatedInputAmountFormatted },
    { label: GOAL_SUMMARY_COPY.remaining, value: formatCurrency(remaining, Currency.CLP) },
  ];

  return (
    <Modal
      open={state === "open"}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      title={name}
      heading="hidden"
      closeLabel={GOAL_SUMMARY_COPY.close}
    >
      <div className="flex flex-col gap-6 px-6 pb-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <Heading as="h3" size="small">
            {name}
          </Heading>
          <Text size="small" variant="secondary">
            {portfolio.totalAmountFormatted} {GOAL_SUMMARY_COPY.amountJoin} {portfolio.goalAmountFormatted}
          </Text>
        </div>
        <div className="flex justify-center">
          <GoalProgressRing size={GOAL_SUMMARY_RING_SIZE} progressPercent={progress}>
            <div className="flex flex-col items-center gap-1">
              <PortfolioDetailImage portfolio={portfolio} />
              <Text size="large" weight="medium">
                {goalCompletedPercent(progress)}%
              </Text>
              <Text size="small" variant="secondary">
                {GOAL_SUMMARY_COPY.completed}
              </Text>
            </div>
          </GoalProgressRing>
        </div>
        <div className="flex flex-col gap-3 rounded-2xl border border-border-primary p-4">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-4">
              <Text size="small" variant="secondary">
                {row.label}
              </Text>
              <Text size="small">{row.value}</Text>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2.5">
          <Button width="full" onClick={() => void goToDeposit({ portfolioId: portfolio.id })}>
            {GOAL_SUMMARY_COPY.deposit}
          </Button>
          <Button width="full" variant="plain" onClick={onEditGoal}>
            {GOAL_SUMMARY_COPY.editGoal}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
