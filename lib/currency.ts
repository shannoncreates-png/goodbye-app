export type Currency = "USD" | "GBP" | "EUR" | "CAD" | "AUD";

const RATES: Record<Currency, number> = {
  USD: 1,
  GBP: 0.79,
  EUR: 0.92,
  CAD: 1.36,
  AUD: 1.53,
};

const SYMBOLS: Record<Currency, string> = {
  USD: "$",
  GBP: "£",
  EUR: "€",
  CAD: "CA$",
  AUD: "A$",
};

export function formatCurrency(amountUSD: number, currency: Currency): string {
  const converted = Math.round(amountUSD * RATES[currency]);
  return `${SYMBOLS[currency]}${converted}`;
}

export function getCurrencySymbol(currency: Currency): string {
  return SYMBOLS[currency];
}

export function convertFromUSD(amountUSD: number, currency: Currency): number {
  return Math.round(amountUSD * RATES[currency]);
}
