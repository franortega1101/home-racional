import { useAssetLogo } from "@racional/api/market";
import { AssetLogo, type AssetLogoProps } from "@racional/ui";
import { ASSET_LOGO_BASE_URL } from "@/modules/movements/constants/movements";

interface ProfileAssetLogoProps {
  assetId: string;
  size: NonNullable<AssetLogoProps["size"]>;
}

export function ProfileAssetLogo({ assetId, size }: ProfileAssetLogoProps) {
  const { logo, isPending } = useAssetLogo(assetId);
  return (
    <AssetLogo
      assetId={assetId}
      src={logo ?? `${ASSET_LOGO_BASE_URL}/${assetId}.png`}
      size={size}
      state={isPending ? "loading" : "ready"}
    />
  );
}
