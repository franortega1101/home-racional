import { event } from "./define-event";

export const SEARCH_EVENTS = {
  FILTER_CHIP_PRESSED: event<{ chip_id: string; is_active: boolean }>()("search_filter_chip_pressed"),
} as const;
