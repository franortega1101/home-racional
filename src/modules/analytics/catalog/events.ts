import type { Banner, BannerPlacement } from "@racional/api/banners";
import type { InvestmentObjectiveKey } from "@racional/api/portfolios";
import type { GaParams } from "@racional/integrations/firebase";
import type { Currency } from "@racional/ui";
import type { ScreenName } from "@/modules/analytics/constants/screen-names";
import type { IPO_LEAD, IpoLeadSource } from "@/modules/analytics/constants/sources";

type Catalog<T extends Record<string, Record<string, GaParams[string] | undefined>>> = T;

export type ItemCategory = "stock" | "etf";

export type CatalogItem = {
  item_id: string;
  item_category?: ItemCategory;
  index?: number;
};

export type ItemListId =
  | "positions"
  | "favorites"
  | "popular"
  | "featured_assets"
  | "markets_today"
  | "theme"
  | "search_results"
  | "search_recommended"
  | "related_assets";

type ItemList = { item_list_id: ItemListId; item_list_name?: string; items: readonly CatalogItem[] };

type BannerPromotion = {
  promotion_id: string;
  creative_name: Banner["type"];
  creative_slot: BannerPlacement;
  items: readonly CatalogItem[];
};

type ProductPromotion<Id extends string, CreativeName extends string, CreativeSlot extends string> = {
  promotion_id: Id;
  creative_name: CreativeName;
  creative_slot: CreativeSlot;
  items: readonly [{ item_id: Id }];
};

export const STOCK_LENDING_PROMOTION_ID = "stock_lending";

type StockLendingPromotionId = typeof STOCK_LENDING_PROMOTION_ID;

export type StockLendingPromotion =
  | ProductPromotion<StockLendingPromotionId, "stocks_boost_modal", "reminder">
  | ProductPromotion<StockLendingPromotionId, "stocks_boost_banner", BannerPlacement>;

export const MARGIN_UPGRADE_PROMOTION_ID = "margin_upgrade";

type MarginUpgradePromotionId = typeof MARGIN_UPGRADE_PROMOTION_ID;

export type MarginUpgradeBannerSlot = "wallet" | "account";

export type MarginUpgradePromotion =
  | ProductPromotion<MarginUpgradePromotionId, "margin_upgrade_modal", "reminder">
  | ProductPromotion<MarginUpgradePromotionId, "margin_upgrade_banner", MarginUpgradeBannerSlot>;

export const PRO_PORTFOLIOS_CAMPAIGN_PROMOTION_ID = "pro_portfolios_campaign";

type ProPortfoliosCampaignPromotionId = typeof PRO_PORTFOLIOS_CAMPAIGN_PROMOTION_ID;

export type ProPortfoliosCampaignSlot = "reminder" | "banner";

export type ProPortfoliosCampaignPromotion =
  | ProductPromotion<
      ProPortfoliosCampaignPromotionId,
      "pro_portfolios_campaign_modal",
      ProPortfoliosCampaignSlot
    >
  | ProductPromotion<ProPortfoliosCampaignPromotionId, "pro_portfolios_campaign_sheet", "reminder">;

export const LEGAL_AGREEMENTS_UPDATE_PROMOTION_ID = "legal_agreements_update";

type LegalAgreementsUpdatePromotionId = typeof LEGAL_AGREEMENTS_UPDATE_PROMOTION_ID;

export type LegalAgreementsNoticeContext = "purchase" | "deposit" | "transfer";

export type LegalAgreementsUpdateSlot = "reminder" | "banner" | "link" | LegalAgreementsNoticeContext;

export type LegalAgreementsNoticeCreativeName =
  | "terms_notice"
  | "purchase_blocked"
  | "deposit_as_cash";

export type LegalAgreementsUpdatePromotion =
  | ProductPromotion<
      LegalAgreementsUpdatePromotionId,
      "legal_agreements_update_modal",
      LegalAgreementsUpdateSlot
    >
  | ProductPromotion<
      LegalAgreementsUpdatePromotionId,
      LegalAgreementsNoticeCreativeName,
      LegalAgreementsNoticeContext
    >;

type Promotion =
  | BannerPromotion
  | StockLendingPromotion
  | MarginUpgradePromotion
  | ProPortfoliosCampaignPromotion
  | LegalAgreementsUpdatePromotion;

type PortfolioOperation = { portfolio_id: string };

type AccountType = "portfolio" | "wallet";

type MoneyAmount = { value: number; currency: Currency };

type OrderErrorCode =
  | "order_create_failed"
  | "insufficient_funds"
  | "non_tradable_asset"
  | "network_error"
  | "validation_error"
  | "api_error"
  | "unknown";

type StockOrderErrorCode = OrderErrorCode | "extended_hours_pro_required" | "extended_hours_closed";

type BuyOrderType = "market" | "limit" | "stop" | "market_if_touched" | "recurring";

type SellOrderType = Exclude<BuyOrderType, "recurring">;

type RecurrentBuyErrorCode = "not_found" | "access_forbidden" | "amount_below_minimum" | "api_error" | "unknown";

export type DepositEntryPoint =
  | "home"
  | "home_wallet"
  | "home_portfolios"
  | "header"
  | "portfolio_detail"
  | "portfolio_goal_sheet"
  | "portfolio_created"
  | "first_investment"
  | "movements"
  | "deposit_redistribution"
  | "alert_banner"
  | "stock_purchase"
  | "deep_link";

type DepositPaymentType = "khipu" | "banking_balance";

type DepositOperation = {
  entry_point: DepositEntryPoint;
  payment_type: DepositPaymentType;
  account_type: AccountType;
} & MoneyAmount;

export type StockBuyEntryPoint =
  | "home"
  | "home_wallet"
  | "home_stocks_info"
  | "asset_page"
  | "asset_ranking"
  | "first_investment";

type StockOrder<T extends BuyOrderType> = {
  item_id: string;
  item_category?: ItemCategory;
  order_type: T;
} & MoneyAmount;

export type StockSellEntryPoint = "asset_page";

export type WithdrawalEntryPoint =
  | "home"
  | "home_wallet"
  | "header"
  | "movements"
  | "movement_detail"
  | "portfolio_detail"
  | "agent_chat";

export type ProGateEntryPoint =
  | "recurring_purchase_gate"
  | "extended_hours_gate"
  | "transaction_limit_gate"
  | "order_type_gate";

export type SubscriptionEntryPoint =
  | ProGateEntryPoint
  | "my_subscription"
  | "deep_link"
  | "pro_portfolios_campaign";

export type SubscriptionPaymentType = "banking_card" | "card";

type SubscriptionErrorCode =
  | "card_tokenization_failed"
  | "charge_refused"
  | "subscription_creation_failed"
  | "timeout"
  | "unknown";

export type BankingSendEntryPoint = "money_home" | "deep_link";

type BankingSend = { entry_point: BankingSendEntryPoint; to_account_type: "banking" | "bank" } & MoneyAmount;

export type PortfolioCreateEntryPoint =
  | "home"
  | "home_portfolios"
  | "first_investment"
  | "asset_page"
  | "header"
  | "deposit";

type PortfolioType = "recommended" | "personalized";

type PortfolioField = "name" | "goal" | "strategy";

export type RedistributionEntryPoint = "home_banner" | "movements" | "movement_detail";

type Redistribution = { entry_point: RedistributionEntryPoint; account_type: AccountType } & MoneyAmount;

export const REFERRAL_APPLY_ENTRY_POINT = {
  HEADER_GIFT: "header_gift",
  ACCOUNT_HOME: "account_home",
  DEPOSIT: "deposit",
  DEEP_LINK: "deep_link",
} as const;

export type ReferralApplyEntryPoint = (typeof REFERRAL_APPLY_ENTRY_POINT)[keyof typeof REFERRAL_APPLY_ENTRY_POINT];

type Kyc = { entry_point: "onboarding" | "banking_activation"; method: "didit" };

type Mfa = { entry_point: "login"; method: "email" | "didit" };

export type TransferEntryPoint = "header" | "home_wallet" | "movements" | "portfolio_detail";

type UnknownFailure = { error_code: "unknown" };

export type StockLendingEntryPoint = "onboarding" | "reminder" | "banner" | "settings" | "dividend_reinvestment";

type StockLendingUnenroll = { entry_point: "settings" };

export type EventCatalog = Catalog<{
  page_view: { page_title: ScreenName; page_location: string };
  view_item_list: ItemList;
  select_item: ItemList;
  view_promotion: Promotion;
  select_promotion: Promotion;
  login: { method: "password" | "passkey" };
  sign_up: { method: "password" };
  search: { search_term: string; results_count: number };
  view_item: { items: readonly CatalogItem[] };
  add_to_wishlist: { items: readonly CatalogItem[] };
  tutorial_begin: Record<never, never>;
  tutorial_complete: Record<never, never>;
  generate_lead:
    | { lead_source: "banking_waitlist_screen"; lead_type: "banking_waitlist" }
    | { lead_source: IpoLeadSource; lead_type: typeof IPO_LEAD.TYPE; item_id: string };
  select_content: {
    content_type:
      | "banking_waitlist_rule"
      | "theme"
      | "read"
      | "profile"
      | "help_link"
      | "deposit_shortcut";
    content_id: string;
  };
  share: {
    content_type: "asset" | "read" | "theme" | "profile" | "referral_code" | "banking_receipt";
    item_id?: string;
    method?: "share_sheet" | "copy";
  };
  portfolio_archive_complete: PortfolioOperation;
  portfolio_archive_fail: PortfolioOperation & UnknownFailure;
  portfolio_delete_complete: PortfolioOperation;
  portfolio_delete_fail: PortfolioOperation & UnknownFailure;
  margin_optin_complete: Record<never, never>;
  margin_optin_fail: UnknownFailure;
  margin_optin_cancel: Record<never, never>;
  stock_lending_enroll_complete: { entry_point: StockLendingEntryPoint };
  stock_lending_enroll_fail: { entry_point: StockLendingEntryPoint } & UnknownFailure;
  stock_lending_enroll_cancel: { entry_point: "onboarding" };
  stock_lending_unenroll_complete: StockLendingUnenroll;
  stock_lending_unenroll_fail: StockLendingUnenroll & UnknownFailure;
  tax_treaty_accept: Record<never, never>;
  tax_treaty_cancel: Record<never, never>;
  legal_agreements_accept: { entry_point: LegalAgreementsUpdateSlot };
  legal_agreements_cancel: { entry_point: LegalAgreementsUpdateSlot };
  w8_renewal_accept: Record<never, never>;
  w8_renewal_cancel: Record<never, never>;
  deposit_begin: { entry_point: DepositEntryPoint; account_type?: AccountType };
  deposit_submit: DepositOperation & { transaction_id: string };
  deposit_complete: DepositOperation & { transaction_id: string };
  deposit_fail: DepositOperation & {
    transaction_id?: string;
    error_code: "operation_restricted" | "api_error" | "khipu_failed" | "unknown";
  };
  stock_buy_begin: { entry_point: StockBuyEntryPoint; item_id?: string };
  stock_buy_complete: StockOrder<BuyOrderType> & {
    entry_point: StockBuyEntryPoint;
    payment_type: "buying_power" | "khipu" | "banking_balance";
    transaction_id: string;
  };
  stock_buy_fail: StockOrder<BuyOrderType> & {
    entry_point: StockBuyEntryPoint;
    payment_type: "buying_power" | "khipu" | "banking_balance";
    error_code: StockOrderErrorCode | "khipu_failed";
  };
  stock_sell_begin: { entry_point: StockSellEntryPoint; item_id: string };
  stock_sell_complete: StockOrder<SellOrderType> & { entry_point: StockSellEntryPoint; transaction_id: string };
  stock_sell_fail: StockOrder<SellOrderType> & { entry_point: StockSellEntryPoint; error_code: StockOrderErrorCode };
  withdrawal_begin: { entry_point: WithdrawalEntryPoint; account_type: AccountType };
  withdrawal_complete: { entry_point: WithdrawalEntryPoint; account_type: AccountType; transaction_id: string; portfolio_id?: string } & MoneyAmount;
  withdrawal_fail: { entry_point: WithdrawalEntryPoint; account_type: AccountType; error_code: OrderErrorCode; portfolio_id?: string } & MoneyAmount;
  transfer_begin: { entry_point: TransferEntryPoint; from_account_type: AccountType };
  transfer_complete: {
    entry_point: TransferEntryPoint;
    from_account_type: AccountType;
    to_account_type: AccountType;
    transaction_id: string;
  } & MoneyAmount;
  transfer_fail: {
    entry_point: TransferEntryPoint;
    from_account_type: AccountType;
    to_account_type: AccountType;
    error_code: OrderErrorCode;
  } & MoneyAmount;
  subscription_begin: { entry_point: SubscriptionEntryPoint };
  purchase: {
    entry_point: SubscriptionEntryPoint;
    payment_type: SubscriptionPaymentType;
    transaction_id: string;
    items: readonly CatalogItem[];
  } & MoneyAmount;
  subscription_fail: {
    entry_point: SubscriptionEntryPoint;
    payment_type: SubscriptionPaymentType;
    item_id: string;
    error_code: SubscriptionErrorCode;
  } & MoneyAmount;
  subscription_end_complete: Record<never, never>;
  subscription_end_fail: { error_code: "api_error" };
  banking_send_begin: { entry_point: BankingSendEntryPoint };
  banking_send_complete: BankingSend & { transaction_id: string };
  banking_send_fail: BankingSend & { error_code: "transfer_rejected" | "api_error" };
  portfolio_create_begin: { entry_point: PortfolioCreateEntryPoint; investment_objective?: InvestmentObjectiveKey };
  portfolio_create_complete: {
    entry_point: PortfolioCreateEntryPoint;
    portfolio_id: string;
    investment_objective: InvestmentObjectiveKey;
    portfolio_type: PortfolioType;
  };
  portfolio_create_fail: {
    entry_point: PortfolioCreateEntryPoint;
    investment_objective: InvestmentObjectiveKey;
    portfolio_type: PortfolioType;
    error_code: "creation_error" | "api_error";
  };
  portfolio_edit_complete: { portfolio_id: string; field: PortfolioField };
  portfolio_edit_fail: { portfolio_id: string; field: PortfolioField; error_code: "api_error" };
  deposit_redistribution_begin: { entry_point: RedistributionEntryPoint };
  deposit_redistribution_complete: Redistribution & { transaction_id: string };
  deposit_redistribution_fail: Redistribution & {
    error_code: "redistribution_timeout" | "redistribution_failed" | "network_error" | "validation_error" | "unknown";
  };
  recurrent_buy_edit_complete: { item_id: string; frequency: "daily" | "weekly" | "monthly" } & MoneyAmount;
  recurrent_buy_edit_fail: { item_id: string; error_code: RecurrentBuyErrorCode };
  recurrent_buy_delete_complete: { item_id: string };
  recurrent_buy_delete_fail: { item_id: string; error_code: RecurrentBuyErrorCode };
  referral_code_apply_complete: {
    entry_point: ReferralApplyEntryPoint;
    transaction_id: string;
    value?: number;
    currency: Currency;
  };
  referral_code_apply_fail: {
    entry_point: ReferralApplyEntryPoint;
    error_code:
      | "user_not_found"
      | "already_redeemed"
      | "already_deposited"
      | "redemption_not_allowed"
      | "campaign_inactive"
      | "invalid_code"
      | "code_inactive"
      | "self_referral"
      | "api_error";
  };
  kyc_begin: Kyc;
  kyc_submit: Kyc & { transaction_id: string };
  kyc_complete: Kyc & { transaction_id: string; verification_status: "approved" | "pending_review" };
  kyc_fail: Kyc & { transaction_id?: string; error_code: "declined" | "session_create_failed" | "sdk_error" };
  mfa_begin: Mfa;
  mfa_complete: Mfa;
  mfa_fail: Mfa & {
    error_code: "code_incorrect" | "in_review" | "liveness_failed" | "cancelled" | "login_failed" | "unknown";
  };
  stocks_currency_change_complete: {
    currency: Currency;
    entry_point: "home_stocks_card" | "account_preferences";
  };
}>;

export type EventName = keyof EventCatalog;

export type EventParamsOf<N extends EventName> = EventCatalog[N];

export type TrackArgs<N extends EventName> =
  Record<never, never> extends EventParamsOf<N> ? [params?: EventParamsOf<N>] : [params: EventParamsOf<N>];
