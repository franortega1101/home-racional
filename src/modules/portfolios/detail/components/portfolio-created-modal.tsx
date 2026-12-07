import type { PortfolioDetail } from "@racional/api/portfolios";
import { Button, Heading, Modal, Text } from "@racional/ui";
import { RISK_LEVEL_MAX } from "@/modules/portfolios/creation/constants/creation";
import { PORTFOLIO_CREATED_COPY } from "@/modules/portfolios/detail/constants/portfolio-detail";
import type { CreatedModalState } from "@/modules/portfolios/detail/hooks/use-created-modal";
import { horizonLabel } from "@/modules/portfolios/detail/utils/key-stats";
import { objectiveImageFor } from "@/modules/portfolios/utils/objective-image";

export interface PortfolioCreatedModalProps {
  portfolio: PortfolioDetail;
  state: CreatedModalState;
  onClose: () => void;
  onDeposit: () => void;
}

export function PortfolioCreatedModal({ portfolio, state, onClose, onDeposit }: PortfolioCreatedModalProps) {
  const hasGoal = Boolean(portfolio.goalAmountFormatted && portfolio.goalYear);

  return (
    <Modal
      open={state === "open"}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      title={PORTFOLIO_CREATED_COPY.title}
      heading="hidden"
      closeLabel={PORTFOLIO_CREATED_COPY.close}
    >
      <div className="flex flex-col gap-6 px-6 pb-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex flex-col items-center gap-6">
            <img
              src={objectiveImageFor(portfolio.investmentObjective)}
              alt=""
              className="size-18 object-contain"
            />
            <Heading as="h3" size="small">
              {PORTFOLIO_CREATED_COPY.title}
            </Heading>
          </div>
          {hasGoal ? (
            <Text size="small" variant="secondary">
              {PORTFOLIO_CREATED_COPY.goalPrefix}{" "}
              <Text as="span" size="small">
                {portfolio.goalAmountFormatted}
              </Text>{" "}
              {PORTFOLIO_CREATED_COPY.goalJoin}{" "}
              <Text as="span" size="small">
                {portfolio.goalYear}
              </Text>
              .
            </Text>
          ) : null}
          <div className="flex w-full flex-col gap-2.5 rounded-2xl border border-border-primary p-4">
            {portfolio.investmentHorizon === undefined ? null : (
              <div className="flex items-center justify-between gap-4">
                <Text size="small" variant="secondary">
                  {PORTFOLIO_CREATED_COPY.horizon}
                </Text>
                <Text size="small">{horizonLabel(portfolio.investmentHorizon)}</Text>
              </div>
            )}
            {portfolio.riskLevel === undefined ? null : (
              <div className="flex items-center justify-between gap-4">
                <Text size="small" variant="secondary">
                  {PORTFOLIO_CREATED_COPY.riskLevel}
                </Text>
                <Text size="small">
                  {portfolio.riskLevel}/{RISK_LEVEL_MAX}
                </Text>
              </div>
            )}
          </div>
          <Text size="xsmall" variant="secondary">
            {PORTFOLIO_CREATED_COPY.hint}
          </Text>
        </div>
        <Button width="full" onClick={onDeposit}>
          {PORTFOLIO_CREATED_COPY.deposit}
        </Button>
      </div>
    </Modal>
  );
}
