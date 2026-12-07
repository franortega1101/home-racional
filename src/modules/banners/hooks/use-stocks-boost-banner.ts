import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { BANNERS_QUERY_KEY, type AlertBanner, type BannerPlacement } from "@racional/api/banners";
import { useUpdateFpsl, useUserFeatures } from "@racional/api/user-features";
import { useBannerActions } from "@/modules/banners/hooks/use-banner-actions";
import { BOOST_COPY, BOOST_MODAL } from "@/modules/stocks-boost/constants/stocks-boost";
import { useBoostLinks } from "@/modules/stocks-boost/hooks/use-boost-links";
import { stockLendingAnalytics } from "@/modules/stocks-boost/utils/stock-lending-analytics";
import { TOAST_TONE } from "@/modules/toast/constants/toast";
import { showToast } from "@/modules/toast/store/toast.store";

export function useStocksBoostBanner(banner: AlertBanner, placement: BannerPlacement) {
  const { dismiss, trackPress } = useBannerActions(banner, placement);
  const { data: features } = useUserFeatures();
  const links = useBoostLinks();
  const enroll = useUpdateFpsl();
  const queryClient = useQueryClient();
  const [termsOpen, setTermsOpen] = useState(false);

  const confirm = () =>
    enroll.mutate({ enabled: true }, {
      onSuccess: () => {
        stockLendingAnalytics.enrolled("banner");
        setTermsOpen(false);
        void queryClient.invalidateQueries({ queryKey: BANNERS_QUERY_KEY });
      },
      onError: () => {
        stockLendingAnalytics.enrollFailed("banner");
        showToast({ title: BOOST_COPY.error, tone: TOAST_TONE.NEGATIVE });
      },
    });

  return {
    links,
    dismiss,
    confirm,
    activated: enroll.isSuccess,
    confirming: enroll.isPending ? "loading" : "idle",
    termsState: termsOpen ? BOOST_MODAL.OPEN : BOOST_MODAL.CLOSED,
    activate: () => {
      trackPress();
      if (features.fpsl?.agreementAccepted) confirm();
      else setTermsOpen(true);
    },
    closeTerms: () => {
      if (!enroll.isPending) setTermsOpen(false);
    },
  } as const;
}
