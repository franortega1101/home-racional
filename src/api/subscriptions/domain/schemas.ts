import { z } from "zod";
import { acceptDocumentItemSchema } from "../../legal-documents/domain/schemas";
import {
  SUBSCRIPTION_AGREEMENT_STEP,
  SUBSCRIPTION_EDIT_ACTION,
  SUBSCRIPTION_EDIT_STATUS,
  SUBSCRIPTION_FEATURE_CATEGORY_ID,
  SUBSCRIPTION_INTENT_STATUS,
  SUBSCRIPTION_PERIODICITY,
  SUBSCRIPTION_PLAN,
  SUBSCRIPTION_STATUS,
  SUBSCRIPTION_TYPE,
} from "../subscriptions-constants";

const planPricingSchema = z.object({
  amountCLP: z.number(),
  amountCLPFormatted: z.string(),
  monthlyEquivalentCLPFormatted: z.string().optional(),
  annualTotalCLPFormatted: z.string().optional(),
});

const featureAvailabilitySchema = z.object({
  available: z.boolean(),
  displayValue: z.string().optional(),
});

export const subscriptionPlanSchema = z.object({
  id: z.enum(SUBSCRIPTION_PLAN),
  name: z.string(),
  displayOrder: z.number(),
  features: z.array(z.string()),
  pricing: z.object({ monthly: planPricingSchema, yearly: planPricingSchema }),
});

export const subscriptionPlansSchema = z.object({
  plans: z.array(subscriptionPlanSchema),
  featureCategories: z
    .array(
      z.object({
        id: z.enum(SUBSCRIPTION_FEATURE_CATEGORY_ID).optional().catch(undefined),
        name: z.string(),
        features: z.array(
          z.object({
            title: z.string(),
            description: z.string().optional(),
            note: z.string().optional(),
            free: featureAvailabilitySchema,
            pro: featureAvailabilitySchema,
          }),
        ),
      }),
    )
    .optional(),
  processingCopy: z
    .object({
      steps: z
        .object({
          tokenizing: z.string().optional(),
          creating: z.string().optional(),
          confirming: z.string().optional(),
        })
        .optional(),
      subtitle: z.string().optional(),
      unconfirmed: z.object({ title: z.string().optional(), subtitle: z.string().optional() }).optional(),
      goHomeLabel: z.string().optional(),
    })
    .optional(),
});

export const userSubscriptionSchema = z.object({
  id: z.string(),
  type: z.enum(SUBSCRIPTION_TYPE).optional(),
  periodicity: z.enum(SUBSCRIPTION_PERIODICITY),
  periodicityLabel: z.string(),
  status: z.enum(SUBSCRIPTION_STATUS),
  totalAmountFormatted: z.string(),
  cardNumberFormatted: z.string().optional(),
  createdAtFormatted: z.string().optional(),
  expirationDate: z.string().optional(),
  expirationDateFormatted: z.string().optional(),
  nextPaymentDate: z.string().optional(),
  nextPaymentDateFormatted: z.string().optional(),
  failedPayments: z.boolean().optional(),
  welcome: z
    .object({ title: z.string(), message: z.string().nullable(), actionLabel: z.string() })
    .optional(),
});

const amountSchema = z.object({ amountCLP: z.number(), amountCLPFormatted: z.string() });

const pricingDisplaySchema = z.object({
  price: z.string(),
  priceSuffix: z.string().nullable(),
  detail: z.string().nullable(),
  tag: z.string().nullable(),
});

const calculatedPricingSchema = z.object({
  regular: amountSchema,
  withPromo: amountSchema.optional(),
  hasPromo: z.boolean(),
  display: pricingDisplaySchema.optional(),
});

const termsUpdateSchema = z.object({
  badge: z.string().nullable().default(null),
  title: z.string(),
  intro: z.string(),
  changesTitle: z.string(),
  changes: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
      icon: z.string().nullable().default(null),
    }),
  ),
  note: z.string().nullable().default(null),
  documentsTitle: z.string(),
  documentGroups: z.array(
    z.object({
      title: z.string(),
      links: z.array(z.object({ label: z.string(), url: z.string() })),
    }),
  ),
  consentLabel: z.string(),
  actionLabel: z.string(),
  contentVersion: z.string().nullable().default(null),
  documents: z.array(acceptDocumentItemSchema),
});

const proTermsConsentSchema = z.object({
  linkLabel: z.string(),
  url: z.string(),
  consentLabel: z.string(),
  documents: z.array(acceptDocumentItemSchema),
});

export const subscriptionAgreementSchema = z.object({
  step: z.enum(SUBSCRIPTION_AGREEMENT_STEP),
  termsUpdate: termsUpdateSchema.nullable(),
  proTermsConsent: proTermsConsentSchema.nullable(),
});

export const newSubscriptionPeriodicitySchema = z.enum([
  SUBSCRIPTION_PERIODICITY.MONTHLY,
  SUBSCRIPTION_PERIODICITY.YEARLY,
]);

const subscribeScreenSchema = z.object({
  title: z.string(),
  highlightsTitle: z.string(),
  highlights: z.array(z.object({ title: z.string(), description: z.string() })),
  allBenefitsLabel: z.string(),
  actionLabel: z.string(),
  periodicityOptions: z.array(
    z.object({ value: newSubscriptionPeriodicitySchema, label: z.string() }),
  ),
});

export const subscriptionPricingSchema = z.object({
  plans: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      pricing: z.object({ monthly: calculatedPricingSchema, yearly: calculatedPricingSchema }),
    }),
  ),
  currentPromotion: z
    .object({
      amountToChargeMonthlyIVA: z.number(),
      amountToChargeMonthlyInAYear: z.number(),
      amountToChargeYearlyIVA: z.number(),
      amountToChargeYearlyInAMonthIVA: z.number(),
      promoCostLabel: z.string().optional(),
    })
    .nullable(),
  isEligibleForPromo: z.boolean(),
  annualExtension: z.object({ validUntil: z.string(), notice: z.string() }).nullish(),
  agreement: subscriptionAgreementSchema.nullable().optional(),
  screen: subscribeScreenSchema.optional(),
  checkout: z.object({ securePaymentNote: z.string() }).optional(),
});

export const createSubscriptionIntentInputSchema = z.object({
  periodicity: newSubscriptionPeriodicitySchema,
  kushkiToken: z.string().min(1),
});

export const subscriptionIntentInputSchema = z.object({ intentId: z.string().min(1) });

export const updateSubscriptionIntentInputSchema = subscriptionIntentInputSchema.extend({
  deviceToken: z.string().optional(),
  error: z.boolean().optional(),
});

export const subscriptionIntentSchema = z.object({
  id: z.string(),
  status: z.enum(SUBSCRIPTION_INTENT_STATUS).optional(),
  subscriptionId: z.string().optional(),
  error: z.boolean().optional(),
});

export const createSubscriptionEditInputSchema = z.object({
  subscriptionId: z.string().min(1),
  action: z.enum(SUBSCRIPTION_EDIT_ACTION),
});

export const subscriptionEditInputSchema = z.object({
  subscriptionId: z.string().min(1),
  editId: z.string().min(1),
});

export const subscriptionEditSchema = z.object({
  id: z.string(),
  status: z.enum(SUBSCRIPTION_EDIT_STATUS),
});
