import { Button } from "@racional/ui";
import { useHomeFavorites } from "@racional/api/favorites";
import { useSectionNavigation } from "@/hooks/use-section-navigation";
import { FAVORITES_COPY } from "@/modules/favorites/constants/favorites";

export function FavoritesSeeAll() {
  const { data: favorites } = useHomeFavorites();
  const { goToFavorites } = useSectionNavigation();

  if (favorites.length === 0) return null;

  return (
    <Button variant="ghost" size="small" onClick={goToFavorites}>
      {FAVORITES_COPY.seeAll}
    </Button>
  );
}
