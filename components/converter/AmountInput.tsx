"use client"

interface AmountInputProps {
  value:       string
  onChange:    (value: string) => void
  symbol?:     string
  disabled?:   boolean
}

export function AmountInput({
  value,
  onChange,
  symbol   = "$",
  disabled = false,
}: AmountInputProps) {

  // Format angka untuk display dengan thousand separator
  const formatDisplay = (raw: string): string => {
    if (!raw || raw === ".") return raw

    const [integer, decimal] = raw.split(".")

    // Tambah koma setiap 3 digit di bagian integer
    const formattedInteger = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",")

    // Kalau ada desimal, gabungkan kembali
    return decimal !== undefined
      ? `${formattedInteger}.${decimal}`
      : formattedInteger
  }

  // Hapus koma sebelum dikirim ke parent (untuk kalkulasi)
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/,/g, "")
    onChange(raw)
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
        Amount
      </label>

      {/* Container input dengan symbol di kiri */}
      <div className="relative">
        {/* Symbol mata uang */}
        <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center">
          <span className="text-sm font-semibold text-zinc-400 select-none">
            {symbol}
          </span>
        </div>

        <input
          type="text"
          inputMode="decimal"
          value={formatDisplay(value)}
          onChange={handleChange}
          disabled={disabled}
          placeholder="0"
          className="
            w-full rounded-xl border border-zinc-200 bg-white
            py-3 pl-8 pr-4 text-right text-2xl font-semibold
            text-zinc-800 placeholder:text-zinc-300
            transition-all duration-200
            hover:border-zinc-300
            focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-200
            disabled:cursor-not-allowed disabled:opacity-50
            dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100
            dark:placeholder:text-zinc-600 dark:hover:border-zinc-600
            dark:focus:border-zinc-500 dark:focus:ring-zinc-700
          "
        />
      </div>

      {/* Hint text */}
      <p className="text-xs text-zinc-400">
        Enter the amount to convert
      </p>
    </div>
  )
}