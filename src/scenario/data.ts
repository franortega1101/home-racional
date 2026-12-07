// Datos de prueba del home de un usuario con 4 Stocks y 3 Portafolios.
// Los textos de UI vienen del código de racional web y del BFF (indicado en cada uno);
// los montos, precios, fechas y nombres de portafolio son inventados para el prototipo.
import type { AccountInfo } from "@racional/api/account";
import type { Banner } from "@racional/api/banners";
import type { FavoriteCard } from "@racional/api/favorites";
import type { ChartPoint, InvestmentSummary, ViewSummary } from "@racional/api/investments";
import type { LegalAgreementsUpdate } from "@/api/legal-agreements-update/domain/types";
import type { RecentMovement } from "@racional/api/movements";
import type { MarketQuote } from "@racional/api/market";
import type { PortfolioChart, PortfolioDetail, PortfolioSummary, PortfolioTips } from "@racional/api/portfolios";
import type { Position } from "@racional/api/stocks-positions";
import type { UserSettings } from "@/api/user/domain/types";
import type { UserFeatures } from "@racional/api/user-features";
import type { UserStatus } from "@racional/api/user-status";
import type { WalletSummary } from "@racional/api/wallet";
import type { WithdrawalErrorStatus } from "@racional/api/withdrawals";
import { Currency, formatCurrency } from "@racional/ui";
import { INVESTMENT_PERIOD_ORDER } from "@/modules/investments/constants/investment-periods";
import { MARKET, PENDING, type AlertTone, type ScenarioState } from "./store";

const clp = (amount: number) => formatCurrency(Math.round(amount), Currency.CLP);
const usd = (amount: number) => formatCurrency(amount, Currency.USD);

const DAY_MS = 24 * 60 * 60 * 1000;
const TODAY = new Date("2026-12-07T15:00:00-03:00").getTime();
const USD_CLP = 940;

// Logos de DriveWealth (URL que aparece en racional-app). META no tiene logo ahí → fallback de iniciales.
const logo = (assetId: string) => `https://drivewealth.imgix.net/symbols/${assetId.toLowerCase()}.png`;

// --- Stocks ---

interface Holding {
  assetId: string;
  name: string;
  shares: number;
  price: number;
  avgCost: number;
  dayPercent: number;
}

const HOLDINGS: Holding[] = [
  { assetId: "AAPL", name: "Apple", shares: 8, price: 238.5, avgCost: 195, dayPercent: 0.82 },
  { assetId: "NVDA", name: "NVIDIA", shares: 12, price: 142.3, avgCost: 98, dayPercent: -1.24 },
  { assetId: "TSLA", name: "Tesla", shares: 3.5, price: 352.1, avgCost: 260, dayPercent: 2.13 },
  { assetId: "AMZN", name: "Amazon", shares: 5, price: 221.8, avgCost: 205, dayPercent: -0.41 },
];

const STOCKS_TOTAL_USD = HOLDINGS.reduce((sum, holding) => sum + holding.shares * holding.price, 0);
const STOCKS_COST_USD = HOLDINGS.reduce((sum, holding) => sum + holding.shares * holding.avgCost, 0);
const STOCKS_DAY_USD = HOLDINGS.reduce(
  (sum, holding) => sum + (holding.shares * holding.price * holding.dayPercent) / (100 + holding.dayPercent),
  0,
);

export function stockPositionsFor(): Position[] {
  return HOLDINGS.map((holding) => {
    const amount = holding.shares * holding.price;
    const pl = amount - holding.shares * holding.avgCost;
    const dayPl = (amount * holding.dayPercent) / (100 + holding.dayPercent);
    return {
      assetId: holding.assetId,
      name: holding.name,
      displayIcon: logo(holding.assetId),
      amountUSD: amount,
      amountUSDFormatted: usd(amount),
      amountOfShares: holding.shares,
      amountOfSharesFormatted: String(holding.shares).replace(".", ","),
      sharePriceOriginalCurrency: holding.price,
      avgCost: holding.avgCost,
      unrealizedPL: pl,
      unrealizedPLPercent: (pl / (holding.shares * holding.avgCost)) * 100,
      unrealizedDayPL: dayPl,
      unrealizedDayPLPercent: holding.dayPercent,
      weight: (amount / STOCKS_TOTAL_USD) * 100,
      hasActiveRecurrentBuy: holding.assetId === "AAPL",
    };
  });
}

// --- Portafolios ---

interface PortfolioSeed {
  id: string;
  portfolioName: string;
  investmentObjective: PortfolioSummary["investmentObjective"];
  total: number;
  input: number;
  dayPercent: number;
  goalProgress?: number;
}

const PORTFOLIOS: PortfolioSeed[] = [
  { id: "portafolio-vivienda", portfolioName: "Vivienda", investmentObjective: "new_home", total: 4_812_340, input: 4_350_000, dayPercent: 0.31, goalProgress: 48 },
  { id: "portafolio-retiro", portfolioName: "Retiro", investmentObjective: "retirement", total: 2_163_905, input: 1_900_000, dayPercent: 0.44 },
  { id: "portafolio-emergencia", portfolioName: "Fondo de emergencia", investmentObjective: "emergency", total: 905_120, input: 880_000, dayPercent: 0.05, goalProgress: 91 },
];

const PORTFOLIOS_TOTAL = PORTFOLIOS.reduce((sum, portfolio) => sum + portfolio.total, 0);
const PORTFOLIOS_INPUT = PORTFOLIOS.reduce((sum, portfolio) => sum + portfolio.input, 0);
const PORTFOLIOS_DAY = PORTFOLIOS.reduce(
  (sum, portfolio) => sum + (portfolio.total * portfolio.dayPercent) / (100 + portfolio.dayPercent),
  0,
);

export function portfoliosFor(): PortfolioSummary[] {
  return PORTFOLIOS.map((portfolio) => {
    const profit = portfolio.total - portfolio.input;
    return {
      id: portfolio.id,
      portfolioName: portfolio.portfolioName,
      investmentObjective: portfolio.investmentObjective,
      totalAmount: portfolio.total,
      totalAmountFormatted: clp(portfolio.total),
      profitAmount: profit,
      profitAmountFormatted: clp(profit),
      profitPercentage: (profit / portfolio.input) * 100,
      dailyProfitAmount: (portfolio.total * portfolio.dayPercent) / (100 + portfolio.dayPercent),
      dailyProfitPercentage: portfolio.dayPercent,
      goalProgress: portfolio.goalProgress,
    };
  });
}

// --- Gráficos ---

const HISTORY_DAYS = 2 * 365;
const PERIOD_DAYS: Record<string, number> = { "1S": 7, MTD: 7, "1M": 30, YTD: 340, "1A": 365, "5A": HISTORY_DAYS };

// Curva genérica: aportes que crecen por mes y un valor que sube con algo de ruido.
function history(total: number, input: number, seed: number): { timestamp: number; value: number; contributions: number }[] {
  const points = [];
  for (let day = 0; day <= HISTORY_DAYS; day += 2) {
    const progress = day / HISTORY_DAYS;
    const contributions = input * (0.15 + 0.85 * Math.min(1, Math.floor(day / 30 + 1) / (HISTORY_DAYS / 30)));
    const growth = 1 + (total / input - 1) * progress + 0.025 * Math.sin(day / (9 + seed)) + 0.012 * Math.sin(day / 3.3);
    points.push({ timestamp: TODAY - (HISTORY_DAYS - day) * DAY_MS, value: contributions * growth, contributions });
  }
  const last = points[points.length - 1];
  last.value = total;
  last.contributions = input;
  return points;
}

function intraday(total: number, day: number): { timestamp: number; value: number; contributions: number }[] {
  const points = [];
  for (let minute = 0; minute <= 390; minute += 10) {
    const value = total - day + day * (minute / 390) + Math.abs(day) * 0.4 * Math.sin(minute / 23);
    points.push({ timestamp: TODAY - (390 - minute) * 60_000, value, contributions: total - day });
  }
  points[points.length - 1].value = total;
  return points;
}

function chartsFor(total: number, input: number, day: number, seed: number, toUsd: boolean): Record<string, ChartPoint[]> {
  const all = history(total, input, seed);
  const toPoint = (point: { timestamp: number; value: number; contributions: number }): ChartPoint => ({
    date: new Date(point.timestamp).toISOString(),
    amount: toUsd ? point.value * USD_CLP : point.value,
    contributions: toUsd ? point.contributions * USD_CLP : point.contributions,
    ...(toUsd ? { amountUSD: point.value, contributionsUSD: point.contributions } : {}),
  });
  const charts: Record<string, ChartPoint[]> = { "1D": intraday(total, day).map(toPoint) };
  for (const period of INVESTMENT_PERIOD_ORDER) {
    if (period === "1D") continue;
    const days = PERIOD_DAYS[period];
    const from = days === undefined ? -Infinity : TODAY - days * DAY_MS;
    charts[period] = all.filter((point) => point.timestamp >= from).map(toPoint);
  }
  return charts;
}

function performance(charts: Record<string, ChartPoint[]>, toUsd: boolean, format: (amount: number) => string) {
  const result: NonNullable<ViewSummary["totals"]["performance"]> = {};
  for (const [period, points] of Object.entries(charts)) {
    const first = points[0];
    const last = points[points.length - 1];
    if (!first || !last) continue;
    const value = (point: ChartPoint) => (toUsd ? (point.amountUSD ?? point.amount) : point.amount);
    const contributions = (point: ChartPoint) =>
      toUsd ? (point.contributionsUSD ?? point.contributions ?? 0) : (point.contributions ?? 0);
    const amount =
      period === "1D"
        ? value(last) - value(first)
        : value(last) - value(first) - (contributions(last) - contributions(first));
    const base = period === "1D" ? value(first) : value(first) + (contributions(last) - contributions(first));
    result[period] = { amount, amountFormatted: format(Math.abs(amount)), percentage: base > 0 ? (amount / base) * 100 : 0 };
  }
  return result;
}

// Etiqueta de última actualización: racional-bff-api utils/date/view-last-update.utils.ts
// (mercado abierto → "Hoy d MMM, HH:mm"; cerrado → "d MMM, HH:mm" del último cierre).
function updatedAtLabel(state: ScenarioState): string {
  return state.market === MARKET.OPEN ? "Hoy 7 dic, 15:00" : "5 dic, 18:00";
}

function view(
  state: ScenarioState,
  currency: "USD" | "CLP",
  total: number,
  input: number,
  day: number,
  seed: number,
  totalCLP?: number,
): ViewSummary {
  const toUsd = currency === "USD";
  const format = toUsd ? usd : clp;
  const charts = chartsFor(total, input, day, seed, toUsd);
  return {
    currency,
    totals: {
      totalAmount: total,
      totalAmountFormatted: format(total),
      totalAmountCLP: totalCLP,
      performance: performance(charts, toUsd, format),
    },
    charts,
    isMarketOpen: state.market === MARKET.OPEN,
    updatedAtLabel: updatedAtLabel(state),
  };
}

export function investmentSummaryFor(state: ScenarioState): InvestmentSummary {
  const stocksCLP = STOCKS_TOTAL_USD * USD_CLP;
  return {
    views: {
      total: view(
        state,
        "CLP",
        stocksCLP + PORTFOLIOS_TOTAL,
        STOCKS_COST_USD * USD_CLP + PORTFOLIOS_INPUT,
        STOCKS_DAY_USD * USD_CLP + PORTFOLIOS_DAY,
        1,
      ),
      stocks: view(state, "USD", STOCKS_TOTAL_USD, STOCKS_COST_USD, STOCKS_DAY_USD, 2, stocksCLP),
      portfolios: view(state, "CLP", PORTFOLIOS_TOTAL, PORTFOLIOS_INPUT, PORTFOLIOS_DAY, 3),
    },
  };
}

const PORTFOLIO_PERIOD_DAYS: Record<string, number> = { "1S": 7, MTD: 7, "1M": 30, YTD: 340, "1A": 365 };

function projectionFor(portfolio: PortfolioSeed): PortfolioChart {
  const monthly = 100_000;
  const data = [];
  const pessimistic = [];
  const optimistic = [];
  for (let month = 0; month <= 120; month += 3) {
    const contributions = portfolio.total + monthly * month;
    const rate = (r: number) => contributions * Math.pow(1 + r / 12, month * 0.55);
    const timestamp = new Date(TODAY + month * 30 * DAY_MS).toISOString();
    data.push({ timestamp, value: rate(0.07), contributions, isProjected: true });
    pessimistic.push({ timestamp, value: rate(0.03), isProjected: true });
    optimistic.push({ timestamp, value: rate(0.11), isProjected: true });
  }
  return { data, scenarios: { pessimistic, optimistic } };
}

export function portfolioChartFor(portfolioId: string, period = "1M"): PortfolioChart {
  const index = PORTFOLIOS.findIndex((portfolio) => portfolio.id === portfolioId);
  const portfolio = PORTFOLIOS[index];
  if (!portfolio) return { data: [] };
  if (period === "Futuro") return projectionFor(portfolio);
  const toPoint = (point: { timestamp: number; value: number; contributions: number }) => ({
    timestamp: new Date(point.timestamp).toISOString(),
    value: point.value,
    contributions: point.contributions,
  });
  if (period === "1D") {
    return { data: intraday(portfolio.total, (portfolio.total * portfolio.dayPercent) / (100 + portfolio.dayPercent)).map(toPoint) };
  }
  const days = PORTFOLIO_PERIOD_DAYS[period];
  const from = days === undefined ? -Infinity : TODAY - days * DAY_MS;
  return { data: history(portfolio.total, portfolio.input, index + 4).filter((point) => point.timestamp >= from).map(toPoint) };
}

// --- Detalle de portafolio ---

// racional-bff-api services/asset-benefits/benefits.constants.ts → BENEFIT_CONTENT.art107
const BENEFIT_107_LIR = {
  iconUrl: "https://storage.googleapis.com/racional-images/benefits/107-lir.png",
  text: "Solo pagas 10% de impuesto sobre tus ganancias al vender con el 107 LIR.",
  url: "https://ayuda.racional.cl/es/articles/5884283-es-verdad-que-con-el-107-lir-solo-pago-10-en-impuestos-por-ganancias-de-capital",
};

interface EtfHolding {
  assetId: string;
  assetName?: string;
  target: number;
  price: number;
  dayPercent: number;
  art107?: boolean;
}

// Nombres reales: web/apps/frontend/src/modules/legacy-links/constants/legacy-deep-links.ts.
// Precios por cuota y composición: inventados. Caja mínima 0,5 % (CASH_MINIMUM_PERCENTAGE del BFF).
const ETF = {
  CFIETFGE: { assetId: "CFIETFGE", assetName: "ETF Acciones Globales de Singular", price: 1_842, dayPercent: 0.38 },
  CFMDIVO: { assetId: "CFMDIVO", assetName: "ETF Acciones Nacionales con Dividendos de Itaú", price: 1_215, dayPercent: 0.22, art107: true },
  CFIETFCC: { assetId: "CFIETFCC", assetName: "ETF Bonos Nacionales de Singular", price: 1_068, dayPercent: 0.04 },
  CFISP500: { assetId: "CFISP500", assetName: "ETF Acciones S&P 500 Singular", price: 2_390, dayPercent: 0.51 },
  CFMITNIPSA: { assetId: "CFMITNIPSA", assetName: "ETF Acciones Nacionales Large Cap de Itaú", price: 2_075, dayPercent: 0.29 },
  CFIETFCD: { assetId: "CFIETFCD", assetName: "ETF Corta Duración de Singular", price: 1_003, dayPercent: 0.02 },
};
// Logos de los ETFs chilenos: bucket de racional-images (todos existen, verificados).
const etfIcon = (assetId: string) => `https://storage.googleapis.com/racional-images/assets/${assetId}.png`;

const CASH: EtfHolding = { assetId: "CASH", target: 0.5, price: 1, dayPercent: 0 };

const PORTFOLIO_HOLDINGS: Record<string, EtfHolding[]> = {
  "portafolio-vivienda": [
    { ...ETF.CFIETFGE, target: 55 },
    { ...ETF.CFMDIVO, target: 25 },
    { ...ETF.CFIETFCC, target: 19.5 },
    CASH,
  ],
  "portafolio-retiro": [
    { ...ETF.CFISP500, target: 50 },
    { ...ETF.CFIETFGE, target: 30 },
    { ...ETF.CFMITNIPSA, target: 19.5 },
    CASH,
  ],
  "portafolio-emergencia": [
    { ...ETF.CFIETFCD, target: 70 },
    { ...ETF.CFIETFCC, target: 29.5 },
    CASH,
  ],
};

// Cantidad de activos (sin caja) de un portafolio, a partir de la composición.
export function assetCountFor(portfolioId: string): number {
  return (PORTFOLIO_HOLDINGS[portfolioId] ?? []).filter((holding) => holding.assetId !== "CASH").length;
}

const signedClp = (amount: number) => `${amount >= 0 ? "+" : "-"}${clp(Math.abs(amount))}`;

export function portfolioDetailFor(portfolioId: string): PortfolioDetail {
  const portfolio = PORTFOLIOS.find((p) => p.id === portfolioId) ?? PORTFOLIOS[0];
  const holdings = PORTFOLIO_HOLDINGS[portfolio.id];
  const profit = portfolio.total - portfolio.input;
  const day = (portfolio.total * portfolio.dayPercent) / (100 + portfolio.dayPercent);
  const period = (pct: number) => ({ pct, amount: signedClp((portfolio.total * pct) / 100) });
  const week = period(0.9);
  const mtd = period(1.4);
  const month = period(2.1);
  const ytd = period(7.8);
  const year = period(8.6);
  const invested = holdings.filter((h) => h.assetId !== "CASH").length;
  const composition = holdings.map((holding, index) => {
    const drift = holding.assetId === "CASH" || invested < 2 ? 0 : index === 0 ? 1.2 : -1.2 / (invested - 1);
    const percentage = holding.target + drift;
    const amount = (portfolio.total * percentage) / 100;
    return {
      assetId: holding.assetId,
      assetName: holding.assetName,
      displayIcon: holding.assetId === "CASH" ? undefined : etfIcon(holding.assetId),
      amount,
      amountFormatted: clp(amount),
      amountOfShares: holding.assetId === "CASH" ? 0 : amount / holding.price,
      sharePrice: holding.price,
      sharePriceFormatted: clp(holding.price),
      percentage,
    };
  });
  return {
    id: portfolio.id,
    portfolioName: portfolio.portfolioName,
    investmentObjective: portfolio.investmentObjective,
    totalAmount: portfolio.total,
    totalAmountFormatted: clp(portfolio.total),
    profitAmount: profit,
    profitAmountFormatted: signedClp(profit),
    profitPercentage: (profit / portfolio.input) * 100,
    dailyProfitAmount: day,
    dailyProfitAmountFormatted: signedClp(day),
    dailyProfitPercentage: portfolio.dayPercent,
    accumulatedInputAmount: portfolio.input,
    accumulatedInputAmountFormatted: clp(portfolio.input),
    weekProfitPercentage: week.pct,
    weekProfitAmountFormatted: week.amount,
    mtdProfitPercentage: mtd.pct,
    mtdProfitAmountFormatted: mtd.amount,
    monthProfitPercentage: month.pct,
    monthProfitAmountFormatted: month.amount,
    ytdProfitPercentage: ytd.pct,
    ytdProfitAmountFormatted: ytd.amount,
    yearProfitPercentage: year.pct,
    yearProfitAmountFormatted: year.amount,
    composition,
    strategicPortfolioComposition: {
      portfolio: holdings.map((holding) => ({
        assetId: holding.assetId,
        assetName: holding.assetName,
        displayIcon: holding.assetId === "CASH" ? undefined : etfIcon(holding.assetId),
        percentage: holding.target,
        benefits: holding.art107 ? [{ id: "art107", label: "107 LIR" }] : undefined,
      })),
    },
    benefits: holdings.some((holding) => holding.art107) ? [BENEFIT_107_LIR] : [],
    canArchive: true,
    canDelete: false,
    createdAtYear: 2025,
    ...(portfolio.goalProgress !== undefined
      ? {
          goalAmount: Math.round(portfolio.total / (portfolio.goalProgress / 100)),
          goalAmountFormatted: clp(portfolio.total / (portfolio.goalProgress / 100)),
          goalProgress: portfolio.goalProgress,
          goalYear: 2036,
        }
      : {}),
  } as PortfolioDetail;
}

// Los tips vienen de Firestore (no están en el código): placeholder igual que en el prototipo del detalle.
export function tipsFor(): PortfolioTips {
  return {
    tips: [1, 2, 3].map((n) => ({
      id: `tip-${n}`,
      title: `[Tip ${n} · contenido de Firestore, no verificado]`,
      subtitle: "[no verificado]",
      icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><rect width='32' height='32' rx='8' fill='%23d4d4d8'/></svg>",
      displayOrder: n,
    })),
  } as PortfolioTips;
}

export function quotesFor(portfolioId: string): Map<string, MarketQuote> {
  const holdings = (PORTFOLIO_HOLDINGS[portfolioId] ?? []).filter((holding) => holding.assetId !== "CASH");
  return new Map(
    holdings.map((holding) => [
      `${holding.assetId}.CL`,
      {
        ticker: `${holding.assetId}.CL`,
        name: holding.assetName ?? holding.assetId,
        type: "stock",
        currency: "CLP",
        iconUrl: null,
        ytdPercent: null,
        price: holding.price,
        dayPercent: holding.dayPercent,
      } as unknown as MarketQuote,
    ]),
  );
}

// --- Billetera ---

export function walletFor(): WalletSummary {
  const cash = 312.45;
  return {
    totalAmount: STOCKS_TOTAL_USD + cash,
    totalAmountFormatted: usd(STOCKS_TOTAL_USD + cash),
    buyingPower: cash,
    buyingPowerFormatted: usd(cash),
    cashInAccount: cash,
    cashInAccountFormatted: usd(cash),
    cashAvailableForWithdrawal: cash,
    cashAvailableForWithdrawalFormatted: usd(cash),
    investedAmount: STOCKS_TOTAL_USD,
    investedAmountFormatted: usd(STOCKS_TOTAL_USD),
    totalDividends: 18.32,
    totalDividendsFormatted: usd(18.32),
    totalBoostInterests: 0,
    totalBoostInterestsFormatted: usd(0),
    lastUpdated: new Date(TODAY).toISOString(),
  };
}

// --- Movimientos ---

const dateLabel = (createdAt: string) =>
  new Intl.DateTimeFormat("es-CL", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(createdAt));

function movement(
  id: string,
  hoursAgo: number,
  label: string,
  amount: number,
  currency: "CLP" | "USD",
  type: RecentMovement["type"],
  status: RecentMovement["status"] = "complete",
  distribution: RecentMovement["distribution"] = "none",
): RecentMovement {
  const createdAt = new Date(TODAY - hoursAgo * 60 * 60 * 1000).toISOString();
  return {
    id,
    label,
    date: dateLabel(createdAt),
    createdAt,
    amount,
    currency,
    type,
    status,
    distribution,
    isPrize: false,
    fromRecurring: false,
  };
}

// Labels reales del BFF: constants/movements/types.ts (MovementLabel) y
// constants/movements/formatter.constants.ts (MOVEMENT_TITLE_PREFIXES.BUY = "Compra de").
export function recentMovementsFor(): RecentMovement[] {
  return [
    { ...movement("mov-aapl", 26, "Compra de AAPL", 150, "USD", "stock_buy"), fromRecurring: true },
    movement("mov-dep-vivienda", 70, "Depósito", 200_000, "CLP", "deposit"),
    movement("mov-div-aapl", 170, "Dividendo", 2.1, "USD", "dividend"),
    movement("mov-nvda", 340, "Compra de NVDA", 300, "USD", "stock_buy"),
    movement("mov-dep-retiro", 410, "Depósito", 150_000, "CLP", "deposit"),
  ];
}

// Depósitos por distribuir: el BFF los manda como "¡Distribuye tu depósito!" (MovementLabel.PENDING_DEPOSIT).
export function pendingMovementsFor(state: ScenarioState): RecentMovement[] {
  const pending = (id: string, hoursAgo: number, amount: number) =>
    movement(id, hoursAgo, "¡Distribuye tu depósito!", amount, "CLP", "deposit", "complete", "pending");
  if (state.pending === PENDING.ONE) return [pending("pend-1", 3, 250_000)];
  if (state.pending === PENDING.MANY) return [pending("pend-1", 3, 250_000), pending("pend-2", 50, 100_000)];
  return [];
}

// --- Favoritos ---

const FAVORITES = [
  { assetId: "MSFT", assetName: "Microsoft", price: 431.2, percentage: 0.64 },
  { assetId: "VOO", assetName: "Vanguard S&P 500 ETF", price: 552.9, percentage: 0.21 },
  { assetId: "META", assetName: "Meta Platforms", price: 612.4, percentage: -0.93 },
  { assetId: "GOOGL", assetName: "Alphabet", price: 178.6, percentage: 1.08 },
];

export function favoritesFor(state: ScenarioState): FavoriteCard[] {
  if (!state.favorites) return [];
  return FAVORITES.map((favorite, index) => {
    const baseline = favorite.price / (1 + favorite.percentage / 100);
    return {
      assetId: favorite.assetId,
      assetName: favorite.assetName,
      displayIcon: logo(favorite.assetId),
      currency: "USD",
      price: favorite.price,
      priceFormatted: usd(favorite.price),
      displayPeriod: "1D",
      chart: intraday(favorite.price, favorite.price - baseline).map((point, i) => ({
        date: new Date(point.timestamp).toISOString(),
        amount: point.value + Math.sin(i / (2 + index)) * baseline * 0.002,
      })),
      baseline,
      performance: { percentage: favorite.percentage, amount: favorite.price - baseline },
    };
  });
}

// --- Banners ---

const alertBanner = (id: string, variant: AlertTone, title: string, message: string, actionLabel: string): Banner => ({
  id,
  type: "alert",
  placements: ["home"],
  content: { title, message, actionLabel, variant, dismissible: true },
  action: { kind: "none", value: "" },
});

// Alert: un copy real por tono. Info viene del placement home; los demás, de otros placements del BFF.
const ALERT_BANNERS: Record<AlertTone, Banner> = {
  // services/banners/sources/days-without-deposits-banner.source.ts (home). Los 45 días son inventados.
  info: {
    ...alertBanner(
      "days-without-deposits",
      "info",
      "Llevas 45 días sin depositar",
      "¿La mejor estrategia de inversiones? No perderse ningún mes.",
      "Seguir invirtiendo",
    ),
    action: { kind: "route", value: "/deposit-amount-selection" },
  },
  // No hay alert success en el BFF → placeholder.
  success: alertBanner(
    "alert-success-prototipo",
    "success",
    "[Título alert success · no verificado]",
    "[Mensaje · no hay alert success en el BFF]",
    "[Acción]",
  ),
  // services/banners/sources/subscription-status-banner.source.ts (my_subscription)
  warning: alertBanner(
    "subscription-awaiting-payment-method",
    "warning",
    "Agrega una tarjeta para seguir con Pro",
    "Tu mes gratis dura hasta el 5 ene. Con una tarjeta, el primer cobro es ese día y sigues con todos tus beneficios Pro.",
    "Agregar tarjeta",
  ),
  // services/banners/sources/subscription-status-banner.source.ts (my_subscription)
  error: alertBanner(
    "subscription-failed-payment",
    "error",
    "Tu pago fue rechazado",
    "No pudimos procesar el cobro de tu suscripción. Actualiza tu medio de pago para mantener tus beneficios Pro.",
    "Actualizar medio de pago",
  ),
};

// services/banners/sources/stocks-boost-banner.source.ts (home). Web lo dibuja con StocksBoostBannerItem.
const STOCKS_BOOST_BANNER: Banner = alertBanner(
  "stocks-boost",
  "info",
  "Gana intereses con tus Stocks",
  "Activa Boost y obtén intereses de forma pasiva. Es automático, sin esfuerzo y sin comisiones.",
  "Activar Boost",
);

// Campaign: título/mensaje/imagen vienen de Firestore (campaign-banner.source.ts) → placeholder.
const CAMPAIGN_BANNER: Banner = {
  id: "campaign-prototipo",
  type: "campaign",
  placements: ["home"],
  content: {
    title: "[Título de campaña · Firestore, no verificado]",
    message: "[Mensaje de campaña · no verificado]",
    bgImage: null,
    textColor: null,
  },
  action: { kind: "none", value: "" },
};

// services/banners/sources/cash-in-transit-banner.source.ts (home). El monto en tránsito es inventado.
const CASH_IN_TRANSIT_BANNER: Banner = {
  id: "cash-in-transit-pro",
  type: "pro_cta",
  placements: ["home"],
  content: {
    title: `Tienes ${usd(420)} en tránsito`,
    message: "Conviértete en Pro e inviértelos ahora",
    actionLabel: "Quiero ser pro",
  },
  action: { kind: "route", value: "/(subscription)/plan-selection" },
};

// Pro checkbox: no hay en home; copy real de withdrawal-usd-pro-banner.source.ts (withdrawal_usd).
const PRO_CHECKBOX_BANNER: Banner = {
  id: "withdrawal-usd-pro",
  type: "pro_checkbox",
  placements: ["home"],
  content: {
    title: "Ahorra $9.200/mes en promedio",
    message: "por ser Pro, al cambiar dólares",
    label: "Quiero recibir mi retiro al instante con Racional PRO",
  },
  action: { kind: "none", value: "" },
};

// utils/pro-portfolios-campaign/pro-portfolios-campaign-content.utils.ts → buildBanner(HOME_PROMO)
const PRO_PORTFOLIOS_CAMPAIGN_BANNER: Banner = {
  id: "pro-portfolios-campaign-home_promo",
  type: "pro_cta",
  placements: ["home_promo"],
  content: {
    title: "Hazte Pro y desde enero pagas 0,35% anual en tus Portafolios.",
    message: "",
    actionLabel: "Ver más",
    dismissible: true,
  },
  action: { kind: "route", value: "/(subscription)/pro-portfolios-campaign" },
};

export function bannersFor(state: ScenarioState, placement: string): Banner[] {
  if (placement === "home_promo") return state.promo ? [PRO_PORTFOLIOS_CAMPAIGN_BANNER] : [];
  if (placement !== "home") return [];
  return [
    state.boost ? STOCKS_BOOST_BANNER : null,
    state.alert ? ALERT_BANNERS[state.alertTone] : null,
    state.campaign ? CAMPAIGN_BANNER : null,
    state.proCta ? CASH_IN_TRANSIT_BANNER : null,
    state.proCheckbox ? PRO_CHECKBOX_BANNER : null,
  ].filter((banner): banner is Banner => banner !== null);
}

// --- Usuario ---

export function userStatusFor(): UserStatus {
  return {
    canInvest: true,
    infoComplete: true,
    kycCompleted: true,
    hasDeposited: true,
    hasEverHadStocks: true,
    hasEverHadPortfolios: true,
    drivewealthAccess: true,
    hasDrivewealthAccount: true,
    hasAcceptedStockFirstBuyDisclaimer: true,
    hasOperationInProgress: false,
  };
}

export function accountFor(): AccountInfo {
  return {
    personalInfo: { names: "Camila", lastNames: "Rojas", nickName: "Cami" },
    preferences: { keepHomeInCLP: false, showTransferInstructions: false },
    subscription: "free",
  };
}

export function userSettingsFor(state: ScenarioState): UserSettings {
  return { passkeyOfferDismissed: true, homeProductOrder: state.order };
}

export function userFeaturesFor(): UserFeatures {
  return {
    extendedHours: { enabled: false, agreementAccepted: false },
    fpsl: { enrolled: false, agreementAccepted: false },
  };
}

// racional-bff-api constants/withdrawal-constants.ts → WITHDRAWAL_ERROR_BANNER
export function withdrawalErrorFor(state: ScenarioState): WithdrawalErrorStatus {
  return {
    showInHome: state.withdrawalError,
    showInMovements: state.withdrawalError,
    title: "No pudiste recibir tu retiro",
    description: "Actualiza tus datos bancarios para reintentar.",
  };
}

export function legalAgreementsUpdateFor(): LegalAgreementsUpdate {
  return {
    shouldPrompt: false,
    variant: null,
    agreement: null,
    successMessage: null,
    notices: { purchase: null, deposit: null, transfer: null },
  };
}
