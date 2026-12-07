import { WITHDRAWAL_KIND } from "@racional/api/withdrawals";
import { funnels, track } from "@/modules/analytics/analytics";
import type { AppPath } from "@/modules/analytics/constants/routes";
import { SELL_TYPES } from "@/modules/analytics/events/sell.events";
import { sellSourceFor } from "@/modules/analytics/funnels/sell.funnel";
import type { RouteChange } from "@/modules/analytics/listeners/route-listener";

type RouteHandler = (change: RouteChange) => void;

const SEARCH = {
  SOURCE: "source",
  FROM: "from",
  ENTRY: "entry",
} as const;

function trackWithdrawScreen({ search }: RouteChange): void {
  const source = search.get(SEARCH.SOURCE);
  if (!source) return;
  funnels.sell.start({
    sellType: source === WITHDRAWAL_KIND.WALLET ? SELL_TYPES.WALLET_USD : SELL_TYPES.PORTFOLIO,
    source: sellSourceFor(search.get(SEARCH.ENTRY), search.get(SEARCH.FROM) ?? undefined),
  });
}

export const ROUTE_TRACKING = {
  "/onboarding/email": () => {
    window.setTimeout(() => track("tutorial_begin"), 0);
  },
  "/withdraw": trackWithdrawScreen,
} satisfies Partial<Record<AppPath, RouteHandler>>;
