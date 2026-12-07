import { useRef } from "react";
import { Button, Card, Heading, Icon } from "@racional/ui";
import { QueryBoundary } from "@/lib/query-boundary";
import { PORTFOLIOS_COPY } from "@/modules/portfolios/constants/portfolios";
import { useCreatePortfolioNavigation } from "@/modules/portfolios/hooks/use-create-portfolio-navigation";
import { usePortfoliosDepositEntry } from "@/modules/portfolios/hooks/use-portfolios-deposit-entry";
import { PROTOTIPO, useScenario } from "@/scenario/store";
import { PortfoliosCards } from "./portfolios-cards";
import { PortfoliosTableContent } from "./portfolios-table-content";
import { PortfoliosTableError } from "./portfolios-table-error";
import { PortfoliosTableSkeleton } from "./portfolios-table-skeleton";

export function PortfoliosTable() {
  const goToCreate = useCreatePortfolioNavigation({ entryPoint: "home_portfolios" });
  const goToDeposit = usePortfoliosDepositEntry();
  const cardRef = useRef<HTMLElement>(null);
  const prototipo = useScenario((state) => state.prototipo);

  return (
    <Card ref={cardRef}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Heading as="h3">
          {PORTFOLIOS_COPY.title}
        </Heading>
        <div className="flex items-center gap-2">
          {goToDeposit ? (
            <Button variant="primary" size="small" onClick={goToDeposit}>
              <Icon name="plus" size="sm" />
              {PORTFOLIOS_COPY.deposit}
            </Button>
          ) : null}
          <Button variant="secondary" size="small" onClick={goToCreate}>
            <Icon name="plus" size="sm" />
            {PORTFOLIOS_COPY.create}
          </Button>
        </div>
      </div>
      <QueryBoundary
        fallback={<PortfoliosTableSkeleton />}
        errorFallback={PortfoliosTableError}
      >
        {prototipo === PROTOTIPO.TEST_A ? (
          <PortfoliosCards />
        ) : (
          <PortfoliosTableContent cardRef={cardRef} expandable={prototipo === PROTOTIPO.TEST_B} />
        )}
      </QueryBoundary>
    </Card>
  );
}
