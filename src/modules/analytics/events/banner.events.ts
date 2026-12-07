import { event } from "./define-event";

type BannerProps = { banner_id: string; banner_type: string; source: string };

export const BANNER_EVENTS = {
  DISMISSED: event<BannerProps>()("banner_dismissed"),
} as const;
