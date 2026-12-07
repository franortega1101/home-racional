import { DEPOSIT_SOURCES, type DepositSource } from "@/modules/analytics/constants/sources";

const SOURCE_BY_PATH_PREFIX: readonly [string, DepositSource][] = [
  ["/home", DEPOSIT_SOURCES.HOME_WALLET_HOME],
  ["/wallet", DEPOSIT_SOURCES.HOME_WALLET],
  ["/movements", DEPOSIT_SOURCES.MOVEMENTS],
  ["/distribute", DEPOSIT_SOURCES.DISTRIBUTION_DETAIL],
  ["/portfolios/", DEPOSIT_SOURCES.PORTFOLIO_DETAIL],
];

export function depositSourceForPath(pathname: string): DepositSource {
  const match = SOURCE_BY_PATH_PREFIX.find(([prefix]) => pathname.startsWith(prefix));
  return match ? match[1] : DEPOSIT_SOURCES.HOME_WALLET;
}
