import { Currency } from "@/types/currency"

export const CURRENCIES: Currency[] = [
  { code: "USD", name: "US Dollar",         symbol: "$",  flag: "🇺🇸" },
  { code: "IDR", name: "Indonesian Rupiah", symbol: "Rp", flag: "🇮🇩" },
  { code: "EUR", name: "Euro",              symbol: "€",  flag: "🇪🇺" },
  { code: "GBP", name: "British Pound",     symbol: "£",  flag: "🇬🇧" },
  { code: "JPY", name: "Japanese Yen",      symbol: "¥",  flag: "🇯🇵" },
  { code: "SGD", name: "Singapore Dollar",  symbol: "S$", flag: "🇸🇬" },
  { code: "MYR", name: "Malaysian Ringgit", symbol: "RM", flag: "🇲🇾" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$", flag: "🇦🇺" },
  { code: "CNY", name: "Chinese Yuan",      symbol: "¥",  flag: "🇨🇳" },
  { code: "KRW", name: "Korean Won",        symbol: "₩",  flag: "🇰🇷" },
  { code: "SAR", name: "Saudi Riyal",       symbol: "﷼",  flag: "🇸🇦" },
  { code: "AED", name: "UAE Dirham",        symbol: "د.إ", flag: "🇦🇪" },
]

// Mata uang default saat app pertama dibuka
export const DEFAULT_FROM_CURRENCY = "USD"
export const DEFAULT_TO_CURRENCY  = "IDR"

// Helper: cari Currency object berdasarkan code-nya
export const getCurrencyByCode = (code: string): Currency | undefined => {
  return CURRENCIES.find((c) => c.code === code)
}