import type { InvestmentObjectiveKey } from "@racional/api/portfolios";
import { createFlowRun, track, type PortfolioCreateEntryPoint } from "@/modules/analytics";

type PortfolioType = "recommended" | "personalized";

type PortfolioField = "name" | "goal" | "strategy";

const run = createFlowRun<PortfolioCreateEntryPoint, never>([
  "/portfolios/new",
  "/portfolios/new/",
  "/portfolios/new/objective",
  "/portfolios/new/horizon",
  "/portfolios/new/goal",
  "/portfolios/new/summary",
  "/portfolios/new/strategy",
  "/assets/$assetId",
  "/favorites/$assetId",
  "/positions/$assetId",
]);

export const portfolioAnalytics = {
  createBegin: (entryPoint: PortfolioCreateEntryPoint, objective?: InvestmentObjectiveKey) => {
    run.begin(entryPoint);
    track("portfolio_create_begin", { entry_point: entryPoint, investment_objective: objective });
  },
  createComplete: (portfolioId: string, objective: InvestmentObjectiveKey, type: PortfolioType) => {
    track("portfolio_create_complete", {
      entry_point: run.ensure("home"),
      portfolio_id: portfolioId,
      investment_objective: objective,
      portfolio_type: type,
    });
    run.clear();
  },
  createFail: (objective: InvestmentObjectiveKey, type: PortfolioType, cause?: Error) => {
    track("portfolio_create_fail", {
      entry_point: run.ensure("home"),
      investment_objective: objective,
      portfolio_type: type,
      error_code: cause ? "api_error" : "creation_error",
    });
  },
  editComplete: (portfolioId: string, field: PortfolioField) =>
    track("portfolio_edit_complete", { portfolio_id: portfolioId, field }),
  editFail: (portfolioId: string, field: PortfolioField) =>
    track("portfolio_edit_fail", { portfolio_id: portfolioId, field, error_code: "api_error" }),
};
