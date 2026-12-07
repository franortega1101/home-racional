import { z } from "zod";

const stocksAccountInvestmentsContentSchema = z.object({
  sectionTitle: z.string(),
  sharesLabel: z.string(),
  buyingPowerLabel: z.string(),
  cashInAccountLabel: z.string(),
  withdrawableLabel: z.string(),
});

const stocksAccountDataContentSchema = z.object({
  sectionTitle: z.string(),
  statusLabel: z.string(),
  statusValue: z.string(),
  accountNumberLabel: z.string(),
  accountTypeLabel: z.string(),
  accountTypeValue: z.string(),
  alertsLabel: z.string(),
  restrictionLabel: z.string(),
  restrictionValue: z.string(),
  cashInTransitLabel: z.string(),
});

const stocksAccountContentSchema = z.object({
  footerDisclaimer: z.string(),
  investments: stocksAccountInvestmentsContentSchema,
  data: stocksAccountDataContentSchema,
});

export const stocksAccountSchema = z.object({
  accountId: z.string(),
  accountNo: z.string(),
  accountType: z.enum(["CASH", "MARGIN"]),
  accountStatus: z
    .enum(["OPEN", "PENDING", "OPEN_NO_NEW_TRADES", "CLOSED", "PENDING_CLOSED"])
    .nullable(),
  alertKind: z.enum(["gfv", "pdt"]),
  alertCount: z.number(),
  hasRestriction: z.boolean(),
  content: stocksAccountContentSchema,
});
