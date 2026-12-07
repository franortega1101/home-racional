import { Select } from "@racional/ui";
import { AssetAvatar } from "@/modules/portfolios/components/asset-avatar/asset-avatar";
import { FLOW_COPY } from "@/modules/portfolios/constants/portfolios";
import type { SellableAssetOption } from "@/modules/withdraw/utils/sellable-asset-options";

interface OperationAssetSelectProps {
  assets: SellableAssetOption[];
  value: string;
  onChange: (assetId: string) => void;
}

export function OperationAssetSelect({ assets, value, onChange }: OperationAssetSelectProps) {
  return (
    <Select
      label={FLOW_COPY.asset}
      value={value}
      onValueChange={onChange}
      placeholder={FLOW_COPY.selectAsset}
      options={assets.map((asset) => ({
        value: asset.assetId,
        label: asset.assetName ?? asset.assetId,
        description: asset.assetName ? asset.assetId : undefined,
        trailing: asset.availableFormatted,
        leading: <AssetAvatar assetId={asset.assetId} src={asset.displayIcon} size="sm" />,
      }))}
    />
  );
}
