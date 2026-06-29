"use client"

import { ExchangeRateResponse } from "@/types/currency"
import { getCurrencyByCode }    from "@/constants/currencies"

interface ResultDisplayProps {
  result:    ExchangeRateResponse | null
  isLoading: boolean
  error:     string | null
  amount:    string
}

export function ResultDisplay({
  result,
  isLoading,
  error,
  amount,
}: ResultDisplayProps) {

  // Format angka besar dengan thousand separator + desimal
  const formatAmount = (num: number, decimals: number = 2): string => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(num)
  }

  // Format rate — kalau rate sangat kecil (misal IDR→JPY), pakai lebih banyak desimal
  const formatRate = (rate: number): string => {
    if (rate < 0.01)  return rate.toFixed(6)
    if (rate < 1)     return rate.toFixed(4)
    return rate.toFixed(2)
  }

  const toCurrency = result ? getCurrencyByCode(result.to) : null

  // ─── State 2: Loading ─────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="rounded-2xl border border-zinc-100 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col gap-3">
          <div className="h-3 w-24 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-700" />
          <div className="h-10 w-48 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-700" />
          <div className="h-3 w-36 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-700" />
        </div>
      </div>
    )
  }

  // ─── State 3: Error ───────────────────────────────────────────────────────
  if (error) {
    return (
      <div className="rounded-2xl border border-red-100 bg-red-50 p-6 dark:border-red-900/30 dark:bg-red-950/20">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/50">
            <svg className="h-3 w-3 text-red-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-red-700 dark:text-red-400">
              Conversion failed
            </p>
            <p className="mt-0.5 text-xs text-red-500 dark:text-red-500">
              {error}
            </p>
          </div>
        </div>
      </div>
    )
  }

  // ─── State 1: Idle (belum ada result) ────────────────────────────────────
  if (!result) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col items-center justify-center gap-2 py-4 text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
            <svg className="h-5 w-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-sm text-zinc-400">
            Enter an amount to see the conversion
          </p>
        </div>
      </div>
    )
  }

  // ─── State 4: Success ─────────────────────────────────────────────────────
  return (
    <div className="rounded-2xl border border-zinc-100 bg-gradient-to-br from-zinc-50 to-white p-6 dark:border-zinc-800 dark:from-zinc-900 dark:to-zinc-800">

      {/* Label */}
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
        Converted Amount
      </p>

      {/* Hasil utama */}
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-3xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
          {toCurrency?.symbol}
        </span>
        <span className="text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
          {formatAmount(
            result.convertedAmount,
            result.convertedAmount < 1 ? 4 : 2
          )}
        </span>
        <span className="text-lg font-medium text-zinc-400">
          {result.to}
        </span>
      </div>

      {/* Rate info */}
      <div className="mt-3 flex items-center gap-1.5">
        <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          1 {result.from} = {formatRate(result.rate)} {result.to}
        </p>
      </div>

      {/* Divider */}
      <div className="my-4 h-px bg-zinc-100 dark:bg-zinc-700" />

      {/* Summary baris bawah */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-zinc-400">
          {amount} {result.from} at current rate
        </p>
        <p className="text-xs text-zinc-400">
          Updated {new Date(result.lastUpdated).toLocaleDateString("en-US", {
            month: "short",
            day:   "numeric",
            year:  "numeric",
          })}
        </p>
      </div>
    </div>
  )
}