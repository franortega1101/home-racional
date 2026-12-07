import { useEffect } from "react";
import { trackPageView } from "@/modules/analytics/analytics";
import type { ScreenName } from "@/modules/analytics/constants/screen-names";

export function usePageView(screen: ScreenName | null): void {
  useEffect(() => {
    if (screen) trackPageView(screen);
  }, [screen]);
}
