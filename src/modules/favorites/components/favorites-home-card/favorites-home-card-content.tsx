import { useHomeFavorites } from "@racional/api/favorites";
import { FAVORITES_HOME_CARD_LIMIT } from "@/modules/favorites/constants/favorites";
import { FavoritesEmptyState } from "@/modules/favorites/components/favorites-section/favorites-empty-state";
import { FavoriteHomeRow } from "./favorite-home-row";

export function FavoritesHomeCardContent() {
  const { data: favorites } = useHomeFavorites();

  if (favorites.length === 0) {
    return (
      <FavoritesEmptyState surface="plain" />
    );
  }

  return (
    <div className="@container flex flex-col pt-2">
      {favorites.slice(0, FAVORITES_HOME_CARD_LIMIT).map((favorite) => (
        <FavoriteHomeRow key={favorite.assetId} favorite={favorite} />
      ))}
    </div>
  );
}
