import { useState } from "react";

export function useSellOrigin<T extends string>(
  initial: T,
  assetOrigin: T,
  initialAssetId?: string,
) {
  const [origin, setOrigin] = useState<T>(initial);
  const [selectedAssetId, setSelectedAssetId] = useState(initialAssetId);
  const pickingAsset = origin === assetOrigin;
  const assetId = pickingAsset ? selectedAssetId : undefined;

  return {
    origin,
    assetId,
    pickingAsset,
    complete: !pickingAsset || assetId !== undefined,
    select: (next: T) => {
      setOrigin(next);
      setSelectedAssetId(undefined);
    },
    selectAsset: (next: string) => setSelectedAssetId(next),
  };
}
