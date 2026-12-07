import type { z } from "zod";
import type { PAYMENT_OUTCOME, PAYMENT_STEP } from "../subscriptions-constants";
import type {
  createSubscriptionEditInputSchema,
  createSubscriptionIntentInputSchema,
  newSubscriptionPeriodicitySchema,
  subscriptionEditInputSchema,
  subscriptionEditSchema,
  subscriptionIntentInputSchema,
  subscriptionIntentSchema,
  subscriptionPlanSchema,
  subscriptionPlansSchema,
  subscriptionPricingSchema,
  updateSubscriptionIntentInputSchema,
  userSubscriptionSchema,
} from "./schemas";

export type SubscriptionPlan = z.infer<typeof subscriptionPlanSchema>;
export type SubscriptionPlans = z.infer<typeof subscriptionPlansSchema>;
export type SubscriptionFeatureCategory = NonNullable<SubscriptionPlans["featureCategories"]>[number];
export type SubscriptionProcessingCopy = NonNullable<SubscriptionPlans["processingCopy"]>;
export type UserSubscription = z.infer<typeof userSubscriptionSchema>;
export type SubscriptionPricing = z.infer<typeof subscriptionPricingSchema>;
export type PlanWithPricing = SubscriptionPricing["plans"][number];
export type TermsUpdate = NonNullable<NonNullable<SubscriptionPricing["agreement"]>["termsUpdate"]>;
export type PricingDisplay = NonNullable<PlanWithPricing["pricing"]["monthly"]["display"]>;
export type SubscriptionHighlight = NonNullable<SubscriptionPricing["screen"]>["highlights"][number];
export type SubscriptionPromotion = NonNullable<SubscriptionPricing["currentPromotion"]>;
export type NewSubscriptionPeriodicity = z.infer<typeof newSubscriptionPeriodicitySchema>;
export type CreateSubscriptionIntentInput = z.infer<typeof createSubscriptionIntentInputSchema>;
export type SubscriptionIntentInput = z.infer<typeof subscriptionIntentInputSchema>;
export type UpdateSubscriptionIntentInput = z.infer<typeof updateSubscriptionIntentInputSchema>;
export type SubscriptionIntent = z.infer<typeof subscriptionIntentSchema>;
export type CreateSubscriptionEditInput = z.infer<typeof createSubscriptionEditInputSchema>;
export type SubscriptionEditInput = z.infer<typeof subscriptionEditInputSchema>;
export type SubscriptionEdit = z.infer<typeof subscriptionEditSchema>;
export type PaymentStep = (typeof PAYMENT_STEP)[keyof typeof PAYMENT_STEP];
export type PaymentOutcome = (typeof PAYMENT_OUTCOME)[keyof typeof PAYMENT_OUTCOME];
