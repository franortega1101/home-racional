import type { z } from "zod";
import type { DataResponse } from "../../lib/http/data-response";
import type {
  acceptedLegalDocumentSchema,
  accountStatusInputSchema,
  activateAccountInputSchema,
  moneyLegalDocumentSchema,
  activationStatusSchema,
  activitiesInputSchema,
  activityHistoryInputSchema,
  activityInputSchema,
  activityPageSchema,
  activitySchema,
  bankingCardSchema,
  bankingStatementSchema,
  bankingStatementsSchema,
  bankingStatementUrlSchema,
  cardSecureDataInputSchema,
  cardSecureDataSchema,
  cardStatusInputSchema,
  cardStatusResultSchema,
  createCardInputSchema,
  dashboardSchema,
  depositAccountSchema,
  externalAccountTypeSchema,
  contactBankAccountRefSchema,
  contactBookSchema,
  contactSchema,
  createContactInputSchema,
  investmentFundingInputSchema,
  investmentFundingSchema,
  moneyOutTransferInputSchema,
  primaryAccountSchema,
  requirementsSchema,
  statementUrlInputSchema,
  savingsAnalyticsSchema,
  savingsEntityActivitiesSchema,
  savingsEntityInputSchema,
  savingsEntitySchema,
  savingsMonthlySchema,
  savingsPeriodSchema,
  secureDataTokenSchema,
  transferInputSchema,
  transferResultSchema,
  updateContactInputSchema,
  waitlistMemberSchema,
  waitlistRankingInputSchema,
  waitlistRankingPageSchema,
  waitlistStandingSchema,
} from "./schemas";

export type BankingActivationStatus = z.infer<typeof activationStatusSchema>;
export type BankingRequirements = z.infer<typeof requirementsSchema>;
export type ActivateAccountInput = z.infer<typeof activateAccountInputSchema>;
export type AcceptedLegalDocument = z.infer<typeof acceptedLegalDocumentSchema>;
export type MoneyLegalDocument = z.infer<typeof moneyLegalDocumentSchema>;
export type BankingPrimaryAccount = z.infer<typeof primaryAccountSchema>;
export type BankingCard = z.infer<typeof bankingCardSchema>;
export type BankingDashboard = z.infer<typeof dashboardSchema>;
export type BankingActivity = z.infer<typeof activitySchema>;
export type BankingActivityPage = z.infer<typeof activityPageSchema>;
export type BankingDepositAccount = z.infer<typeof depositAccountSchema>;
export type SavingsEntity = z.infer<typeof savingsEntitySchema>;
export type SavingsMonthly = z.infer<typeof savingsMonthlySchema>;
export type SavingsPeriod = z.infer<typeof savingsPeriodSchema>;
export type SavingsAnalytics = z.infer<typeof savingsAnalyticsSchema>;
export type SavingsEntityActivities = z.infer<typeof savingsEntityActivitiesSchema>;
export type ExternalAccountType = z.infer<typeof externalAccountTypeSchema>;
export type Contact = z.infer<typeof contactSchema>;
export type ContactBook = z.infer<typeof contactBookSchema>;
export type SecureDataToken = z.infer<typeof secureDataTokenSchema>;
export type CardSecureData = z.infer<typeof cardSecureDataSchema>;
export type TransferResult = z.infer<typeof transferResultSchema>;
export type CardStatusResult = z.infer<typeof cardStatusResultSchema>;

export type BankingActivitiesInput = z.infer<typeof activitiesInputSchema>;
export type BankingActivityInput = z.infer<typeof activityInputSchema>;
export type BankingActivityHistoryInput = z.infer<typeof activityHistoryInputSchema>;
export type SavingsEntityInput = z.infer<typeof savingsEntityInputSchema>;
export type CreateContactInput = z.infer<typeof createContactInputSchema>;
export type UpdateContactInput = z.infer<typeof updateContactInputSchema>;
export type ContactBankAccountRef = z.infer<typeof contactBankAccountRefSchema>;
export type AccountStatusInput = z.infer<typeof accountStatusInputSchema>;
export type CardStatusInput = z.infer<typeof cardStatusInputSchema>;
export type CreateCardInput = z.infer<typeof createCardInputSchema>;
export type CardSecureDataInput = z.infer<typeof cardSecureDataInputSchema>;
export type TransferInput = z.infer<typeof transferInputSchema>;
export type MoneyOutTransferInput = z.infer<typeof moneyOutTransferInputSchema>;
export type InvestmentFundingInput = z.infer<typeof investmentFundingInputSchema>;
export type InvestmentFunding = z.infer<typeof investmentFundingSchema>;
export type StatementUrlInput = z.infer<typeof statementUrlInputSchema>;
export type BankingStatement = z.infer<typeof bankingStatementSchema>;
export type BankingStatements = z.infer<typeof bankingStatementsSchema>;
export type BankingStatementUrl = z.infer<typeof bankingStatementUrlSchema>;

export type ActivationStatusResponse = DataResponse<BankingActivationStatus>;
export type RequirementsResponse = DataResponse<BankingRequirements>;
export type MoneyLegalDocumentsResponse = DataResponse<MoneyLegalDocument[]>;
export type PrimaryAccountResponse = DataResponse<BankingPrimaryAccount>;
export type DashboardResponse = DataResponse<BankingDashboard>;
export type ActivityResponse = DataResponse<BankingActivity>;
export type ActivityPageResponse = DataResponse<BankingActivityPage>;
export type DepositAccountResponse = DataResponse<BankingDepositAccount>;
export type SavingsAnalyticsResponse = DataResponse<SavingsAnalytics>;
export type SavingsEntityActivitiesResponse = DataResponse<SavingsEntityActivities>;
export type ContactResponse = DataResponse<Contact>;
export type ContactBookResponse = DataResponse<ContactBook>;
export type SecureDataTokenResponse = DataResponse<SecureDataToken>;
export type TransferResultResponse = DataResponse<TransferResult>;
export type InvestmentFundingResponse = DataResponse<InvestmentFunding>;
export type CardStatusResultResponse = DataResponse<CardStatusResult>;
export type CardResponse = DataResponse<BankingCard>;
export type StatementsResponse = DataResponse<BankingStatements>;
export type StatementUrlResponse = DataResponse<BankingStatementUrl>;

export type WaitlistStanding = z.infer<typeof waitlistStandingSchema>;
export type WaitlistMember = z.infer<typeof waitlistMemberSchema>;
export type WaitlistRankingPage = z.infer<typeof waitlistRankingPageSchema>;
export type WaitlistRankingInput = z.infer<typeof waitlistRankingInputSchema>;
export type WaitlistStandingResponse = DataResponse<WaitlistStanding>;
export type WaitlistRankingPageResponse = DataResponse<WaitlistRankingPage>;
