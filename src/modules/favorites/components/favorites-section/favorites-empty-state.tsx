import { Button, cn, Icon, Text } from "@racional/ui";
import { FAVORITES_COPY } from "@/modules/favorites/constants/favorites";
import { openSearch } from "@/modules/search/store/search.store";

export function FavoritesEmptyState({ surface = "card" }: { surface?: "card" | "plain" }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 px-6 py-8 text-center",
        surface === "card" && "rounded-2xl border border-border-primary",
      )}
    >
      <span className="flex h-12 items-center">
        <Icon name="heart" size="xl" tone="primary" />
      </span>
      <div className="flex flex-col gap-1">
        <Text as="p" size="medium" weight="medium">
          {FAVORITES_COPY.emptyTitle}
        </Text>
        <Text size="small" variant="secondary">
          {FAVORITES_COPY.emptyDescription}
        </Text>
      </div>
      <Button variant="secondary" size="small" onClick={openSearch}>
        {FAVORITES_COPY.emptyAction}
      </Button>
    </div>
  );
}
