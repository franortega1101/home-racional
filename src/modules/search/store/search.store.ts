import { Store } from "@tanstack/store";
import { useSelector } from "@tanstack/react-store";
import { analytics, SEARCH_EVENTS } from "@/modules/analytics";
import {
  SEARCH_INPUT_ID,
  type SearchCategory,
} from "@/modules/search/constants/search";

interface SearchUiState {
  open: boolean;
  query: string;
  category: SearchCategory;
}

const searchStore = new Store<SearchUiState>({
  open: false,
  query: "",
  category: "all",
});

export function openSearch(): void {
  searchStore.setState((state) => ({ ...state, open: true }));
  if (typeof document !== "undefined") {
    document.getElementById(SEARCH_INPUT_ID)?.focus();
  }
}

export function closeSearch(): void {
  searchStore.setState((state) => ({ ...state, open: false }));
}

export function setSearchOpen(open: boolean): void {
  searchStore.setState((state) => ({ ...state, open }));
}

export function setSearchQuery(query: string): void {
  searchStore.setState((state) => ({ ...state, query, open: true }));
}

export function setSearchCategory(category: SearchCategory): void {
  analytics.track(SEARCH_EVENTS.FILTER_CHIP_PRESSED, { chip_id: category, is_active: true });
  searchStore.setState((state) => ({ ...state, category }));
}

export function useSearchOpen(): boolean {
  return useSelector(searchStore, (state) => state.open);
}

export function useSearchQuery(): string {
  return useSelector(searchStore, (state) => state.query);
}

export function useSearchCategory(): SearchCategory {
  return useSelector(searchStore, (state) => state.category);
}
