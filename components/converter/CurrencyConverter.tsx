"use client"

import { useExchangeRate }  from "@/hook/useExchangeRate"
import { getCurrencyByCode } from "@/constants/currencies"
import { CurrencySelect }   from "./CurrencySelect"
import { AmountInput }      from "./AmountInput"
import { ResultDisplay }    from "./ResultDisplay"
import { RateChart }        from "@/components/chart/RateChart"

export function CurrencyConverter() {
  const {
    amount,
    fromCurrency,
    toCurrency,
    result,
    history,
    isLoading,
    isLoadingHistory,
    error,
    handleAmountChange,
    handleFromChange,
    handleToChange,
    handleSwap,
  } = useExchangeRate()

  const fromCurrencyObj = getCurrencyByCode(fromCurrency)
  const toCurrencyObj   = getCurrencyByCode(toCurrency)

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-6">

      {/* ── Card Converter ───────────────────────────────────────────────── */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">

        {/* Header card */}
        <div className="mb-6">
          <h2 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
            Currency Converter
          </h2>
          <p className="mt-0.5 text-xs text-zinc-400">
            Real-time exchange rates
          </p>
        </div>

        {/* Amount input */}
        <AmountInput
          value={amount}
          onChange={handleAmountChange}
          symbol={fromCurrencyObj?.symbol}
          disabled={isLoading}
        />

        {/* ── From / Swap / To ─────────────────────────────────────────── */}
        <div className="mt-4 flex items-end gap-3">

          {/* From */}
          <div className="flex-1">
            <CurrencySelect
              label="From"
              value={fromCurrency}
              onChange={handleFromChange}
              disabled={isLoading}
            />
          </div>

          {/* Swap button */}
          <button
            onClick={handleSwap}
            disabled={isLoading}
            aria-label="Swap currencies"
            className="
              mb-7 flex h-10 w-10 shrink-0 items-center justify-center
              rounded-xl border border-zinc-200 bg-white
              text-zinc-400 shadow-sm
              transition-all duration-200
              hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-600
              active:scale-95
              disabled:cursor-not-allowed disabled:opacity-40
              dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-500
              dark:hover:border-zinc-600 dark:hover:bg-zinc-700 dark:hover:text-zinc-300
            "
          >
            {/* Swap icon */}
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4"
              />
            </svg>
          </button>

          {/* To */}
          <div className="flex-1">
            <CurrencySelect
              label="To"
              value={toCurrency}
              onChange={handleToChange}
              disabled={isLoading}
            />
          </div>
        </div>

        {/* ── Divider ──────────────────────────────────────────────────── */}
        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-zinc-100 dark:bg-zinc-800" />
          <span className="text-xs text-zinc-300 dark:text-zinc-600">result</span>
          <div className="h-px flex-1 bg-zinc-100 dark:bg-zinc-800" />
        </div>

        {/* Result */}
        <ResultDisplay
          result={result}
          isLoading={isLoading}
          error={error}
          amount={amount}
        />
      </div>

      {/* ── Card Chart ───────────────────────────────────────────────────── */}
      <RateChart
        history={history}
        isLoading={isLoadingHistory}
        from={fromCurrency}
        to={toCurrency}
      />

      {/* ── Footer note ──────────────────────────────────────────────────── */}
      <p className="text-center text-xs text-zinc-400">
        Rates are cached hourly and for reference only.
        {" "}
        <span className="text-zinc-300 dark:text-zinc-600">•</span>
        {" "}
        Powered by ExchangeRate API
      </p>

    </div>
  )
}