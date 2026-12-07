import { z } from "zod";
import { verifyAssertionInputSchema } from "../../passkeys/domain/schemas";
import {
  ACCOUNT_STATUS,
  ACTIVATION_STATE,
  ACTIVITY_ENTRY_TYPE,
  ACTIVITY_TYPE,
  CARD_DESIGN,
  CARD_STATUS,
  CARD_TEXT_TONE,
  CONTACT_ACCOUNT_KIND,
  EXTERNAL_ACCOUNT_TYPE,
  MONEY_LEGAL_DOCUMENT_ID,
  PROFILE_FIELD,
  SAVINGS_RANGE,
} from "../banking-constants";

export const activationStatusSchema = z.object({
  state: z.enum(Object.values(ACTIVATION_STATE)),
  accountId: z.string().nullable(),
  sessionCreatedAt: z.string().nullable().optional(),
});

export const requirementsSchema = z.object({
  profileCompleted: z.boolean(),
  missingProfileFields: z.array(z.enum(Object.values(PROFILE_FIELD))),
  emailVerified: z.boolean(),
  phoneVerified: z.boolean(),
  kycCompleted: z.boolean(),
  linked: z.boolean(),
});

export const moneyLegalDocumentSchema = z.object({
  id: z.enum(Object.values(MONEY_LEGAL_DOCUMENT_ID)),
  title: z.string(),
  version: z.string().nullable(),
  url: z.string().nullable(),
});

export const moneyLegalDocumentsSchema = z.array(moneyLegalDocumentSchema);

export const acceptedLegalDocumentSchema = z.object({
  id: z.enum(Object.values(MONEY_LEGAL_DOCUMENT_ID)),
  version: z.string().min(1),
});

export const activateAccountInputSchema = z.object({
  acceptedDocuments: z.array(acceptedLegalDocumentSchema),
  design: z.enum(Object.values(CARD_DESIGN)).optional(),
  passkey: verifyAssertionInputSchema.optional(),
});

export const primaryAccountSchema = z.object({
  id: z.string(),
  status: z.string().nullable(),
  statusUpdateMotive: z.string().nullable(),
  createdAt: z.string().nullish(),
});

export const bankingCardSchema = z.object({
  id: z.string(),
  lastFour: z.string().nullable(),
  cardType: z.string().nullable(),
  status: z.string().nullable(),
  design: z.string().nullable(),
  provider: z.string().nullish(),
  productType: z.string().nullish(),
});

export const dashboardSchema = z.object({
  balance: z.object({
    amount: z.number(),
    currency: z.string(),
    monthlyInflow: z.number(),
    monthlyOutflow: z.number(),
  }),
  cards: z.array(bankingCardSchema),
});

const activityContactSchema = z.object({
  accountId: z.string().nullable(),
  userId: z.string().nullable(),
  name: z.string().nullable(),
  nameAtTransaction: z.string().nullable(),
  holderNameAtTransaction: z.string().nullable(),
  photoUrl: z.string().nullish(),
});

const activityBankTransferSchema = z.object({
  holderName: z.string().nullable(),
  holderIdNumber: z.string().nullable(),
  bankId: z.string().nullable(),
  bankName: z.string().nullable(),
  externalBankAccountId: z.string().nullable(),
});

export const activitySchema = z.object({
  id: z.string(),
  type: z.string().nullable(),
  entryType: z.enum(Object.values(ACTIVITY_ENTRY_TYPE)).nullable(),
  status: z.string().nullable(),
  amount: z.string().nullable(),
  currency: z.string().nullable(),
  description: z.string().nullable(),
  merchantName: z.string().nullish(),
  merchantLogoUrl: z.string().nullish(),
  cardId: z.string().nullable(),
  createdAt: z.string().nullable(),
  contact: activityContactSchema.nullish(),
  bankTransfer: activityBankTransferSchema.nullish(),
  investmentAssetId: z.string().nullish(),
  investmentPortfolioId: z.string().nullish(),
  investmentPortfolioName: z.string().nullish(),
  investmentFundingId: z.string().nullish(),
});

export const activityPageSchema = z.object({
  items: z.array(activitySchema),
  pagination: z.object({
    page: z.number().nullable(),
    totalPages: z.number().nullable(),
    pageSize: z.number().nullable(),
  }),
});

export const depositAccountSchema = z.object({
  holder: z.string(),
  rut: z.string(),
  bank: z.string(),
  accountType: z.string(),
  accountNumber: z.string(),
  email: z.string(),
});

export const savingsEntitySchema = z.object({
  id: z.string(),
  name: z.string(),
  total: z.number(),
  count: z.number(),
  isIncome: z.boolean(),
  photoUrl: z.string().nullish(),
  investmentAssetId: z.string().nullish(),
  investmentPortfolioId: z.string().nullish(),
});

export const savingsMonthlySchema = z.object({
  month: z.string(),
  monthLabel: z.string(),
  income: z.number(),
  expense: z.number(),
  net: z.number(),
});

export const savingsPeriodSchema = z.object({
  summary: z.object({
    totalIncome: z.number(),
    totalExpense: z.number(),
    netChange: z.number(),
  }),
  monthly: z.array(savingsMonthlySchema),
  incomeEntities: z.array(savingsEntitySchema),
  expenseEntities: z.array(savingsEntitySchema),
});

export const savingsEntityActivitiesSchema = z.object({
  entity: savingsEntitySchema,
  items: z.array(activitySchema),
});

export const savingsAnalyticsSchema = z.object({
  periods: z.record(z.string(), savingsPeriodSchema),
});

export const externalAccountTypeSchema = z.enum(Object.values(EXTERNAL_ACCOUNT_TYPE));

export const bankAccountInputSchema = z.object({
  bankId: z.string(),
  accountType: externalAccountTypeSchema,
  accountNumber: z.string(),
});

const racionalContactAccountSchema = z.object({
  kind: z.literal(CONTACT_ACCOUNT_KIND.RACIONAL),
  accountId: z.string(),
});

const bankContactAccountSchema = z.object({
  kind: z.literal(CONTACT_ACCOUNT_KIND.BANK),
  id: z.string(),
  bankId: z.string(),
  bankName: z.string().nullable(),
  accountType: z.string(),
  accountNumber: z.string(),
  lastUsedAt: z.string(),
});

export const contactSchema = z.object({
  id: z.string().nullable(),
  source: z.string(),
  name: z.string(),
  rut: z.string().nullable(),
  phone: z.string().nullable(),
  email: z.string().nullable(),
  photoUrl: z.string().nullable(),
  canEditIdentity: z.boolean(),
  canDelete: z.boolean(),
  accounts: z.array(z.discriminatedUnion("kind", [racionalContactAccountSchema, bankContactAccountSchema])),
  lastUsedAt: z.string().nullable(),
});

export const contactBookSchema = z.object({
  items: z.array(contactSchema),
});

export const secureDataTokenSchema = z.object({
  token: z.string(),
  dcvvExpirationSeconds: z.number().nullable().optional(),
});

export const transferResultSchema = z.object({
  id: z.string(),
  status: z.string(),
  rejectionReason: z.string().nullable().optional(),
});

export const cardStatusResultSchema = z.object({
  status: z.string().nullable(),
});

export const activitiesInputSchema = z.object({
  accountId: z.string(),
  page: z.number().int().min(0).optional(),
  type: z.enum(Object.values(ACTIVITY_TYPE)).optional(),
  entryType: z.enum(Object.values(ACTIVITY_ENTRY_TYPE)).optional(),
  createdFrom: z.string().optional(),
  createdUntil: z.string().optional(),
});

export const activityHistoryInputSchema = activitiesInputSchema.omit({ page: true });

export const savingsEntityInputSchema = z.object({
  accountId: z.string(),
  entityId: z.string(),
  range: z.enum(Object.values(SAVINGS_RANGE)),
});

export const activityInputSchema = z.object({
  accountId: z.string(),
  activityId: z.string(),
});

export const accountInputSchema = z.object({
  accountId: z.string(),
});

export const bankingStatementSchema = z.object({
  period: z.string(),
  label: z.string(),
  statementNumber: z.string(),
});

export const bankingStatementsSchema = z.object({ items: z.array(bankingStatementSchema) });

export const bankingStatementUrlSchema = z.object({
  url: z.string(),
  expiresAt: z.string(),
});

export const statementUrlInputSchema = z.object({
  accountId: z.string(),
  period: z.string(),
});

export const createContactInputSchema = z.object({
  rut: z.string().min(1),
  name: z.string().min(1),
  email: z.string().optional(),
  bankAccount: bankAccountInputSchema,
  passkey: verifyAssertionInputSchema.optional(),
});

export const updateContactInputSchema = z.object({
  contactId: z.string(),
  accountId: z.string(),
  contact: z.object({
    name: z.string().min(1).optional(),
    rut: z.string().optional(),
    email: z.string().nullable().optional(),
  }),
  bankAccount: bankAccountInputSchema,
  passkeys: z
    .object({ contact: verifyAssertionInputSchema, bankAccount: verifyAssertionInputSchema })
    .optional(),
});

export const contactBankAccountRefSchema = z.object({
  contactId: z.string(),
  accountId: z.string(),
  passkey: verifyAssertionInputSchema.optional(),
});

export const accountStatusInputSchema = z.object({
  accountId: z.string(),
  status: z.enum([ACCOUNT_STATUS.ACTIVE, ACCOUNT_STATUS.FROZEN]),
  passkey: verifyAssertionInputSchema.optional(),
});

export const cardStatusInputSchema = z.object({
  cardId: z.string(),
  status: z.enum([CARD_STATUS.ACTIVE, CARD_STATUS.BLOCKED]),
  passkey: verifyAssertionInputSchema.optional(),
});

export const createCardInputSchema = z.object({
  idempotencyKey: z.string(),
  design: z.enum(Object.values(CARD_DESIGN)).optional(),
});

export const cardSecureDataInputSchema = z.object({
  cardId: z.string(),
  textTone: z.enum(Object.values(CARD_TEXT_TONE)),
  passkey: verifyAssertionInputSchema.optional(),
});

export const cardSecureDataSchema = z.object({
  url: z.string(),
  dcvvExpirationSeconds: z.number().nullable(),
});

export const transferInputSchema = z.object({
  accountId: z.string(),
  destinationAccountId: z.string(),
  amount: z.string(),
  description: z.string().optional(),
  destinationContactName: z.string().optional(),
  idempotencyKey: z.string(),
  passkey: verifyAssertionInputSchema.optional(),
});

export const moneyOutTransferInputSchema = z.object({
  accountId: z.string(),
  externalBankAccountId: z.string(),
  amount: z.string(),
  description: z.string().optional(),
  idempotencyKey: z.string(),
  passkey: verifyAssertionInputSchema.optional(),
});

export const investmentFundingInputSchema = z.object({
  accountId: z.string(),
  amount: z.string(),
  assetId: z.string().optional(),
  portfolioId: z.string().optional(),
  idempotencyKey: z.string(),
  passkey: verifyAssertionInputSchema.optional(),
});

export const investmentFundingSchema = z.object({
  fundingId: z.string(),
  status: z.string(),
});

export const waitlistStandingSchema = z.object({
  joined: z.boolean(),
  position: z.number().nullable(),
  total: z.number(),
  points: z.number().nullable(),
  positionsGainedToday: z.number().nullable(),
});

export const waitlistMemberSchema = z.object({
  position: z.number(),
  displayName: z.string(),
  profileId: z.string().nullable(),
  profileImage: z.string().nullable(),
  isAnonymous: z.boolean(),
  points: z.number(),
  isCurrentUser: z.boolean(),
});

export const waitlistRankingPageSchema = z.object({
  total: z.number(),
  offset: z.number(),
  entries: z.array(waitlistMemberSchema),
});

export const waitlistRankingInputSchema = z
  .object({
    offset: z.number().int().min(0),
    limit: z.number().int().min(1),
  })
  .nullable();
