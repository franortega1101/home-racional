import { QueryBoundary } from "@/lib/query-boundary";
import { PromoBannersContent } from "./promo-banners-content";

export function PromoBanners() {
  return (
    <QueryBoundary fallback={null}>
      <PromoBannersContent />
    </QueryBoundary>
  );
}
