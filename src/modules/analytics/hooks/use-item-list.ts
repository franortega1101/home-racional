import { useCallback, useMemo } from "react";
import { track } from "@/modules/analytics/analytics";
import type { ItemListId } from "@/modules/analytics/catalog/events";
import { useViewEvent } from "@/modules/analytics/hooks/use-view-event";

const ITEM_LIST_VIEW_MAX_ITEMS = 20;

export function useItemList(
  listId: ItemListId,
  itemIds: readonly string[] | undefined,
  listName?: string,
): (itemId: string) => void {
  const viewedIds = useMemo(() => itemIds?.slice(0, ITEM_LIST_VIEW_MAX_ITEMS) ?? [], [itemIds]);
  const viewKey = viewedIds.length > 0 ? `${listId}:${listName ?? ""}:${viewedIds.join(",")}` : null;

  useViewEvent(viewKey, () =>
    track("view_item_list", {
      item_list_id: listId,
      item_list_name: listName,
      items: viewedIds.map((item_id, index) => ({ item_id, index })),
    }),
  );

  return useCallback(
    (itemId: string) => {
      const index = itemIds?.indexOf(itemId) ?? -1;
      track("select_item", {
        item_list_id: listId,
        item_list_name: listName,
        items: [{ item_id: itemId, index: index >= 0 ? index : undefined }],
      });
    },
    [listId, listName, itemIds],
  );
}
