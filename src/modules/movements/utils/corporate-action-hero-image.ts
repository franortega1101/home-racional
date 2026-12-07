import type { CorporateActionMovementType } from "@racional/api/movements";
import { CORPORATE_ACTION_HERO_IMAGES } from "@/modules/movements/constants/movements";

export function corporateActionHeroImage(type: CorporateActionMovementType): string {
  switch (type) {
    case "corporate_action_split":
      return CORPORATE_ACTION_HERO_IMAGES.split;
    case "corporate_action_merger":
      return CORPORATE_ACTION_HERO_IMAGES.merger;
    case "corporate_action_spinoff":
      return CORPORATE_ACTION_HERO_IMAGES.spinoff;
  }
}
