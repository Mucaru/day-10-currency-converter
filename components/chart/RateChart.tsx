"use client"

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from "recharts"
import { RateHistoryPoint } from "@/types/currency"

interface RateChartProps {
  history:   RateHistoryPoint[]
  isLoading: boolean
  from:      string
  to:        string
}

// ─── Custom Tooltip ───────────────────────────────────────────────────────────
interface TooltipProps {
  active?:  boolean
  payload?: Array<{ value: number }>
  label?:   string
  from:     string
  to:       string
}

function CustomTooltip({ active, payload, label, from, to }: TooltipProps) {
  if (!active || !payload?.length) return null

  const rate = payload[0].value

  // Format rate adaptif — sama seperti di ResultDisplay
  const formatRate = (r: number) => {
    if (r < 0.01) return r.toFixed(6)
    if (r < 1)    return r.toFixed(4)
    return r.toFixed(2)
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white px-3 py-2 shadow-lg dark:border-zinc-700 dark:bg-zinc-800">
      <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
        {label}
      </p>
      <p className="mt-0.5 text-sm font-semibold text-zinc-800 dark:text-zinc-100">
        1 {from} = {formatRate(rate)} {to}
      </p>
    </div>
  )
}

// ─── Skeleton Chart ───────────────────────────────────────────────────────────
function ChartSkeleton() {
  return (
    <div className="flex h-[200px] items-end gap-2 px-2">
      {[40, 65, 45, 80, 55, 70, 60].map((height, i) => (
        <div
          key={i}
          className="flex-1 animate-pulse rounded-t-md bg-zinc-200 dark:bg-zinc-700"
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────
export function RateChart({ history, isLoading, from, to }: RateChartProps) {

  // Hitung rata-rata untuk reference line
  const avgRate = history.length
    ? history.reduce((sum, p) => sum + p.rate, 0) / history.length
    : 0

  // Format label Y axis — adaptif
  const formatYAxis = (value: number) => {
    if (value < 0.01) return value.toFixed(5)
    if (value < 1)    return value.toFixed(3)
    if (value > 1000) return `${(value / 1000).toFixed(1)}k`
    return value.toFixed(1)
  }

  return (
    <div className="rounded-2xl border border-zinc-100 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">

      {/* Header */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
            7-Day Rate History
          </h3>
          <p className="mt-0.5 text-xs text-zinc-400">
            {from} → {to} exchange rate trend
          </p>
        </div>

        {/* Average badge */}
        {!isLoading && history.length > 0 && (
          <div className="rounded-lg bg-zinc-50 px-3 py-1.5 dark:bg-zinc-800">
            <p className="text-xs text-zinc-400">7d avg</p>
            <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-200">
              {formatYAxis(avgRate)}
            </p>
          </div>
        )}
      </div>

      {/* Chart area */}
      {isLoading ? (
        <ChartSkeleton />
      ) : history.length === 0 ? (
        // Empty state
        <div className="flex h-[200px] items-center justify-center">
          <p className="text-sm text-zinc-400">No history data available</p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <LineChart
            data={history}
            margin={{ top: 5, right: 5, left: 0, bottom: 5 }}
          >
            {/* Grid lines — subtle */}
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="currentColor"
              className="text-zinc-100 dark:text-zinc-800"
              vertical={false}
            />

            {/* X Axis — nama hari */}
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: "currentColor" }}
              className="text-zinc-400"
              axisLine={false}
              tickLine={false}
            />

            {/* Y Axis — nilai rate */}
            <YAxis
              tickFormatter={formatYAxis}
              tick={{ fontSize: 11, fill: "currentColor" }}
              className="text-zinc-400"
              axisLine={false}
              tickLine={false}
              width={55}
              domain={["auto", "auto"]}
            />

            {/* Custom tooltip saat hover */}
            <Tooltip
              content={<CustomTooltip from={from} to={to} />}
              cursor={{
                stroke: "currentColor",
                strokeWidth: 1,
                className: "text-zinc-200 dark:text-zinc-700",
              }}
            />

            {/* Garis rata-rata sebagai reference */}
            <ReferenceLine
              y={avgRate}
              stroke="currentColor"
              strokeDasharray="4 4"
              className="text-zinc-300 dark:text-zinc-600"
            />

            {/* Garis utama chart */}
            <Line
              type="monotone"
              dataKey="rate"
              stroke="#18181b"
              strokeWidth={2}
              dot={{ fill: "#18181b", r: 3, strokeWidth: 0 }}
              activeDot={{ r: 5, fill: "#18181b", strokeWidth: 0 }}
              className="dark:stroke-zinc-100"
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}