import { ExchangeRateResponse, RateHistoryResponse } from "@/types/currency"

// Base URL Route Handler kita sendiri (bukan ExchangeRate API langsung)
const API_BASE = "/api/exchange"

// ─── Fetch hasil konversi ─────────────────────────────────────────────────────
export async function fetchExchangeRate(
  from: string,
  to: string,
  amount: string
): Promise<ExchangeRateResponse> {
  // Validasi sederhana sebelum fetch — hemat satu round trip ke server
  const parsed = parseFloat(amount)
  if (!amount || isNaN(parsed) || parsed <= 0) {
    throw new Error("Please enter a valid amount")
  }

  const params   = new URLSearchParams({ from, to, amount, type: "convert" })
  const response = await fetch(`${API_BASE}?${params}`)

  // Cek apakah HTTP response OK (status 200-299)
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  const data: ExchangeRateResponse = await response.json()

  // Cek apakah business logic berhasil (field success dari kita sendiri)
  if (!data.success) {
    throw new Error("Failed to fetch exchange rate")
  }

  return data
}

// ─── Fetch history 7 hari ────────────────────────────────────────────────────
export async function fetchRateHistory(
  from: string,
  to: string
): Promise<RateHistoryResponse> {
  const params   = new URLSearchParams({ from, to, type: "history" })
  const response = await fetch(`${API_BASE}?${params}`)

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  const data: RateHistoryResponse = await response.json()

  if (!data.success) {
    throw new Error("Failed to fetch rate history")
  }

  return data
}