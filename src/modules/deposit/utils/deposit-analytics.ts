import { Currency } from "@racional/ui";
import {
  createFlowRun,
  track,
  type DepositEntryPoint,
  type DepositSource,
} from "@/modules/analytics";
import { DEPOSIT_DESTINATION } from "@/modules/deposit/constants/deposit";
import { API_ERROR_KIND, apiErrorKind } from "@/modules/errors/utils/api-error-message";

type AccountType = "portfolio" | "wallet";

type PaymentType = "khipu" | "banking_balance";

const KHIPU: PaymentType = "khipu";

const BANKING_BALANCE: PaymentType = "banking_balance";

interface DepositOperation {
  account_type: AccountType;
  value: number;
  transaction_id: string;
}

const ENTRY_POINT_BY_SOURCE = {
  home_wallet: "home_wallet",
  home_wallet_home: "home",
  home_portfolios: "home_portfolios",
  portfolio_detail: "portfolio_detail",
  portfolio_created: "portfolio_created",
  portfolio_goal_sheet: "portfolio_goal_sheet",
  movements: "movements",
  stock_purchase: "stock_purchase",
  alert_banner: "alert_banner",
  distribution_detail: "deposit_redistribution",
  first_investment: "first_investment",
  header: "header",
} as const satisfies Record<DepositSource, DepositEntryPoint>;

export function depositAccountType(target: {
  portfolioId?: string;
  destination?: string;
}): AccountType | undefined {
  if (target.portfolioId || target.destination === DEPOSIT_DESTINATION.PORTFOLIO) return "portfolio";
  return target.destination === DEPOSIT_DESTINATION.WALLET ? "wallet" : undefined;
}

const run = createFlowRun<DepositEntryPoint, DepositOperation>([
  "/deposit",
  "/assets/$assetId",
  "/favorites/$assetId",
  "/positions/$assetId",
]);

function operationParams(
  entryPoint: DepositEntryPoint,
  operation: DepositOperation,
  paymentType: PaymentType = KHIPU,
) {
  return {
    entry_point: entryPoint,
    payment_type: paymentType,
    account_type: operation.account_type,
    value: operation.value,
    currency: Currency.CLP,
    transaction_id: operation.transaction_id,
  } as const;
}

export const depositAnalytics = {
  begin: (source: DepositSource, accountType?: AccountType) => {
    const entryPoint = ENTRY_POINT_BY_SOURCE[source];
    run.begin(entryPoint);
    track("deposit_begin", { entry_point: entryPoint, account_type: accountType });
  },
  submit: (operation: DepositOperation) => {
    const entryPoint = run.ensure("deep_link");
    run.setContext(operation);
    track("deposit_submit", operationParams(entryPoint, operation));
  },
  complete: () => {
    const entryPoint = run.entryPoint();
    const operation = run.context();
    if (!entryPoint || !operation) return;
    track("deposit_complete", operationParams(entryPoint, operation));
    run.clear();
  },
  khipuFailed: () => {
    const entryPoint = run.entryPoint();
    const operation = run.context();
    if (!entryPoint || !operation) return;
    track("deposit_fail", { ...operationParams(entryPoint, operation), error_code: "khipu_failed" });
  },
  moneyFunded: (operation: DepositOperation) => {
    const params = operationParams(run.ensure("deep_link"), operation, BANKING_BALANCE);
    track("deposit_submit", params);
    track("deposit_complete", params);
    run.clear();
  },
  creationFailed: (
    accountType: AccountType,
    value: number,
    error: Error,
    paymentType: PaymentType = KHIPU,
  ) => {
    const entryPoint = run.ensure("deep_link");
    track("deposit_fail", {
      entry_point: entryPoint,
      payment_type: paymentType,
      account_type: accountType,
      value,
      currency: Currency.CLP,
      error_code: apiErrorKind(error) === API_ERROR_KIND.RESTRICTED ? "operation_restricted" : "api_error",
    });
  },
};
