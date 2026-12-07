import type { MovementType } from "@racional/api/movements";
import { AssetLogo, FLAG_COUNTRY, Flag, type FlagProps } from "@racional/ui";
import {
  ASSET_LOGO_BASE_URL,
  KHIPU_TRANSFER_ORDER_TYPES,
  STOCK_ORDER_TYPES,
  USD_ORDER_TYPES,
} from "@/modules/movements/constants/movements";
import { ProfileAssetLogo } from "@/modules/movements/components/movement-detail/profile-asset-logo";
import { WALLET_IMAGES } from "@/modules/wallet/constants/wallet-view";

interface OrderVisualProps {
  assetId: string;
  type: MovementType;
  logo?: string;
  size: NonNullable<FlagProps["size"]>;
}

export function OrderVisual({ assetId, type, logo, size }: OrderVisualProps) {
  if (USD_ORDER_TYPES.includes(type)) {
    return <Flag country={FLAG_COUNTRY.USA} size={size} />;
  }
  if (KHIPU_TRANSFER_ORDER_TYPES.includes(type)) {
    return <AssetLogo assetId={assetId} src={WALLET_IMAGES.buyingPower} size={size} />;
  }
  if (logo) {
    return <AssetLogo assetId={assetId} src={logo} size={size} />;
  }
  if (STOCK_ORDER_TYPES.includes(type)) {
    return <ProfileAssetLogo assetId={assetId} size={size} />;
  }
  return <AssetLogo assetId={assetId} src={`${ASSET_LOGO_BASE_URL}/${assetId}.png`} size={size} />;
}
