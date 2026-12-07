import { useEffect, useRef } from "react";
import { track } from "@/modules/analytics/analytics";
import { allowedSearchTerm, normalizeSearchTerm } from "@/modules/analytics/utils/search-term";

export function useSearchEvent(
  term: string,
  resultsCount: number,
  isSearching: boolean,
  assetLabels: readonly string[],
): void {
  const lastTracked = useRef<string | null>(null);

  useEffect(() => {
    const searchTerm = normalizeSearchTerm(term);
    if (searchTerm === null) {
      lastTracked.current = null;
      return;
    }
    if (isSearching || lastTracked.current === searchTerm) return;
    lastTracked.current = searchTerm;
    track("search", {
      search_term: allowedSearchTerm(searchTerm, assetLabels),
      results_count: resultsCount,
    });
  }, [term, resultsCount, isSearching, assetLabels]);
}
