import { MOVEMENT_TYPE, type PassiveMovementDetail } from "@racional/api/movements";
import { PASSIVE_HERO_IMAGES } from "@/modules/movements/constants/movements";

export function passiveHeroImage(passive: PassiveMovementDetail): string {
  switch (passive.type) {
    case MOVEMENT_TYPE.COMMISSION:
      return PASSIVE_HERO_IMAGES.commission;
    case MOVEMENT_TYPE.BOOST_INTEREST:
      return PASSIVE_HERO_IMAGES.boostInterest;
    default:
      return PASSIVE_HERO_IMAGES.dividends;
  }
}
