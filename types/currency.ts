// Representasi satu mata uang
export interface Currency {
  code: string   // "USD", "IDR", "JPY"
  name: string   // "US Dollar", "Indonesian Rupiah"
  symbol: string // "$", "Rp", "¥"
  flag: string   // "🇺🇸", "🇮🇩", "🇯🇵"
}

// Response dari Route Handler kita untuk konversi
export interface ExchangeRateResponse {
  success: boolean
  from: string
  to: string
  rate: number
  convertedAmount: number
  lastUpdated: string
}

// Satu titik data di chart (satu hari)
export interface RateHistoryPoint {
  date: string  // "Mon", "Tue", dst
  rate: number  // nilai kurs hari itu
}

// Response dari Route Handler untuk data chart
export interface RateHistoryResponse {
  success: boolean
  from: string
  to: string
  history: RateHistoryPoint[]
}

// State utama yang dikelola custom hook kita
export interface ConverterState {
  amount: string
  fromCurrency: string
  toCurrency: string
  result: ExchangeRateResponse | null
  history: RateHistoryPoint[]
  isLoading: boolean
  isLoadingHistory: boolean
  error: string | null
}