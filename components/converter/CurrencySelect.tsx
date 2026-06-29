"use client"

import { Currency } from "@/types/currency"
import { CURRENCIES } from "@/constants/currencies"

interface CurrencySelectProps {
  value:    string
  onChange: (code: string) => void
  label:    string
  disabled?: boolean
}

export function CurrencySelect({
  value,
  onChange,
  label,
  disabled = false,
}: CurrencySelectProps) {
  // Cari full object dari code yang dipilih (untuk tampilkan flag + symbol)
  const selected = CURRENCIES.find((c) => c.code === value)

  return (
    <div className="flex flex-col gap-1.5">
      {/* Label */}
      <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
        {label}
      </label>

      {/* Wrapper posisi relatif untuk custom arrow */}
      <div className="relative">
        {/* Flag + Code di sebelah kiri */}
        <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center gap-2">
          <span className="text-lg leading-none">{selected?.flag}</span>
          <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
            {selected?.code}
          </span>
        </div>

        {/* Native select — accessible dan performa terbaik */}
        <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="
            w-full appearance-none rounded-xl border border-zinc-200
            bg-white py-3 pl-16 pr-10
            text-sm text-transparent
            transition-all duration-200
            hover:border-zinc-300
            focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-200
            disabled:cursor-not-allowed disabled:opacity-50
            dark:border-zinc-700 dark:bg-zinc-800
            dark:hover:border-zinc-600 dark:focus:border-zinc-500
            dark:focus:ring-zinc-700
        "
        >
          {CURRENCIES.map((currency: Currency) => (
            <option key={currency.code} value={currency.code}>
              {currency.flag} {currency.code} — {currency.name}
            </option>
          ))}
        </select>

        {/* Custom arrow icon */}
        <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
          <svg
            className="h-4 w-4 text-zinc-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* Nama lengkap mata uang yang dipilih */}
      <p className="text-xs text-zinc-400">
        {selected?.name}
      </p>
    </div>
  )
}