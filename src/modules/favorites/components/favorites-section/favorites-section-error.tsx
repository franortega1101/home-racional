import { Text } from "@racional/ui";
import { FAVORITES_COPY } from "@/modules/favorites/constants/favorites";

export function FavoritesSectionError() {
  return (
    <Text as="p" size="small" variant="secondary">
      {FAVORITES_COPY.error}
    </Text>
  );
}
