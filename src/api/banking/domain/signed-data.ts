import { signedDataSchema } from "../../passkeys/domain/schemas";
import type { SignedData } from "../../passkeys/domain/types";
import { BANKING_SIGNED_ACTION } from "../banking-constants";
import type {
  AccountStatusInput,
  ActivateAccountInput,
  CardSecureDataInput,
  CardStatusInput,
  ContactBankAccountRef,
  CreateContactInput,
  InvestmentFundingInput,
  MoneyOutTransferInput,
  TransferInput,
  UpdateContactInput,
} from "./types";

function definedOnly<T extends object>(data: T): SignedData {
  return signedDataSchema.parse(JSON.parse(JSON.stringify(data)));
}

export function activationSignedData({ acceptedDocuments }: Pick<ActivateAccountInput, "acceptedDocuments">): SignedData {
  return definedOnly({ action: BANKING_SIGNED_ACTION.ACTIVATION, acceptedDocuments });
}

export function transferSignedData(input: TransferInput): SignedData {
  return definedOnly({
    action: BANKING_SIGNED_ACTION.P2P_TRANSFER,
    accountId: input.accountId,
    destinationAccountId: input.destinationAccountId,
    amount: input.amount,
    idempotencyKey: input.idempotencyKey,
  });
}

export function moneyOutTransferSignedData(input: MoneyOutTransferInput): SignedData {
  return definedOnly({
    action: BANKING_SIGNED_ACTION.MONEY_OUT_TRANSFER,
    accountId: input.accountId,
    amount: input.amount,
    externalBankAccountId: input.externalBankAccountId,
    idempotencyKey: input.idempotencyKey,
  });
}

export function investmentFundingSignedData(
  input: Pick<InvestmentFundingInput, "accountId" | "amount" | "idempotencyKey">,
): SignedData {
  return definedOnly({
    action: BANKING_SIGNED_ACTION.INVESTMENT_FUNDING,
    accountId: input.accountId,
    amount: input.amount,
    idempotencyKey: input.idempotencyKey,
  });
}

export function cardSecureDataSignedData({ cardId }: Pick<CardSecureDataInput, "cardId">): SignedData {
  return definedOnly({ action: BANKING_SIGNED_ACTION.CARD_SECURE_DATA_TOKEN, cardId });
}

export function accountStatusSignedData({ accountId, status }: AccountStatusInput): SignedData {
  return definedOnly({ action: BANKING_SIGNED_ACTION.ACCOUNT_STATUS, accountId, status });
}

export function cardStatusSignedData({ cardId, status }: CardStatusInput): SignedData {
  return definedOnly({ action: BANKING_SIGNED_ACTION.CARD_STATUS, cardId, status });
}

export function createContactSignedData(input: CreateContactInput): SignedData {
  return definedOnly({
    action: BANKING_SIGNED_ACTION.CONTACT_CREATE,
    rut: input.rut,
    name: input.name,
    email: input.email,
    bankAccount: input.bankAccount,
  });
}

export function updateContactSignedData(input: UpdateContactInput) {
  return {
    contact: definedOnly({
      action: BANKING_SIGNED_ACTION.CONTACT_UPDATE,
      contactId: input.contactId,
      name: input.contact.name,
      rut: input.contact.rut,
      email: input.contact.email,
    }),
    bankAccount: definedOnly({
      action: BANKING_SIGNED_ACTION.CONTACT_BANK_ACCOUNT_UPDATE,
      contactId: input.contactId,
      accountId: input.accountId,
      bankId: input.bankAccount.bankId,
      accountType: input.bankAccount.accountType,
      accountNumber: input.bankAccount.accountNumber,
    }),
  };
}

export function deleteContactBankAccountSignedData({ contactId, accountId }: ContactBankAccountRef): SignedData {
  return definedOnly({ action: BANKING_SIGNED_ACTION.CONTACT_BANK_ACCOUNT_DELETE, contactId, accountId });
}
