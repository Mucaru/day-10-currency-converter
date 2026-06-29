import { CurrencyConverter } from "@/components/converter/CurrencyConverter"

export default function HomePage() {
  return (
    <main className="min-h-screen px-4 py-16">

      {/* Hero section */}
      <div className="mb-12 text-center">

        {/* Badge */}
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Live rates updated hourly
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Currency Converter
        </h1>

        {/* Subheading */}
        <p className="mt-3 text-base text-zinc-500 dark:text-zinc-400">
          Real-time exchange rates for{" "}
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            12 major currencies
          </span>
          {" "}with 7-day history
        </p>
      </div>

      {/* Main converter */}
      <CurrencyConverter />

    </main>
  )
}