import { Card, Heading } from "@racional/ui";
import { QueryBoundary } from "@/lib/query-boundary";
import { FAVORITES_COPY } from "@/modules/favorites/constants/favorites";
import { FavoritesSectionError } from "@/modules/favorites/components/favorites-section/favorites-section-error";
import { FavoritesSeeAll } from "@/modules/favorites/components/favorites-section/favorites-see-all";
import { FavoritesHomeCardContent } from "./favorites-home-card-content";
import { FavoritesHomeCardSkeleton } from "./favorites-home-card-skeleton";

export function FavoritesHomeCard() {
  return (
    <Card>
      <div className="flex items-center justify-between gap-3">
        <Heading as="h3">
          {FAVORITES_COPY.title}
        </Heading>
        <QueryBoundary fallback={null}>
          <FavoritesSeeAll />
        </QueryBoundary>
      </div>
      <QueryBoundary
        fallback={<FavoritesHomeCardSkeleton />}
        errorFallback={FavoritesSectionError}
      >
        <FavoritesHomeCardContent />
      </QueryBoundary>
    </Card>
  );
}
