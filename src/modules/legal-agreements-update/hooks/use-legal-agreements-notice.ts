import { useCallback, useRef, useState } from "react";
import { useQueryClient, type QueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import {
  legalAgreementsUpdateQueryOptions,
  type LegalAgreementsUpdateNotice,
} from "@racional/api/legal-agreements-update";
import type { LegalAgreementsNoticeContext } from "@/modules/analytics";
import { LEGAL_AGREEMENTS_NOTICE_TIMEOUT_MS } from "@/modules/legal-agreements-update/constants/legal-agreements-update";
import { showLegalAgreementsNotice } from "@/modules/legal-agreements-update/store/legal-agreements-notice.store";

type Proceed = () => void | Promise<void>;

function noticeTimeout(): Promise<null> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(null), LEGAL_AGREEMENTS_NOTICE_TIMEOUT_MS);
  });
}

function currentNotice(
  queryClient: QueryClient,
  context: LegalAgreementsNoticeContext,
): Promise<LegalAgreementsUpdateNotice | null> {
  const fetched = queryClient
    .fetchQuery({ ...legalAgreementsUpdateQueryOptions, retry: false })
    .then((update) => update.notices[context]);
  return Promise.race([fetched, noticeTimeout()]).catch(() => null);
}

export function useLegalAgreementsNotice(context: LegalAgreementsNoticeContext) {
  const queryClient = useQueryClient();
  const router = useRouter();
  const inFlight = useRef(false);
  const [pending, setPending] = useState(false);

  const run = useCallback(
    async (proceed: Proceed, stay?: () => void): Promise<void> => {
      if (inFlight.current) return;
      inFlight.current = true;
      setPending(true);
      const pathname = router.state.location.pathname;
      const notice = await currentNotice(queryClient, context);
      inFlight.current = false;
      setPending(false);
      if (router.state.location.pathname !== pathname) return;
      if (!notice) {
        await proceed();
        return;
      }
      showLegalAgreementsNotice({ context, notice, proceed: () => void proceed(), stay });
    },
    [queryClient, router, context],
  );

  return { run, pending } as const;
}
