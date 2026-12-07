import type { FavoriteCard } from "@racional/api/favorites";

export function hasPriceData(favorite: FavoriteCard): boolean {
  return favorite.priceFormatted !== "";
}
