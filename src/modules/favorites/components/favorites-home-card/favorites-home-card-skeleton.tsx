import { FAVORITES_HOME_CARD_LIMIT } from "@/modules/favorites/constants/favorites";

const ROWS = Array.from({ length: FAVORITES_HOME_CARD_LIMIT }, (item, index) => index);

export function FavoritesHomeCardSkeleton() {
  return (
    <div className="flex animate-pulse flex-col pt-2">
      {ROWS.map((row) => (
        <div key={row} className="h-16 w-full rounded-xl bg-background-skeletons" />
      ))}
    </div>
  );
}
