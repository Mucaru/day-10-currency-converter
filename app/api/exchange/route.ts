import { NextRequest, NextResponse } from "next/server"

// Ambil API key dari environment variable (aman, hanya ada di server)
const API_KEY  = process.env.EXCHANGE_RATE_API_KEY
const BASE_URL = "https://v6.exchangerate-api.com/v6"

// ─── GET /api/exchange?from=USD&to=IDR&amount=100 ────────────────────────────
export async function GET(request: NextRequest) {
  try {
    // 1. Validasi API key tersedia
    if (!API_KEY) {
      return NextResponse.json(
        { success: false, error: "API key not configured" },
        { status: 500 }
      )
    }

    // 2. Ambil query params dari URL
    const searchParams = request.nextUrl.searchParams
    const from         = searchParams.get("from")
    const to           = searchParams.get("to")
    const amount       = searchParams.get("amount")
    const type         = searchParams.get("type") // "convert" | "history"

    // 3. Validasi input wajib ada
    if (!from || !to) {
      return NextResponse.json(
        { success: false, error: "Missing required params: from, to" },
        { status: 400 }
      )
    }

    // 4. Handle dua jenis request yang berbeda
    if (type === "history") {
      return await getHistory(from, to)
    }

    return await convertCurrency(from, to, amount)

  } catch (error) {
    console.error("[Exchange API Error]", error)
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    )
  }
}

// ─── Helper: Convert mata uang ───────────────────────────────────────────────
async function convertCurrency(
  from: string,
  to: string,
  amount: string | null
) {
  const parsedAmount = parseFloat(amount ?? "1")

  // Validasi amount harus angka yang valid
  if (isNaN(parsedAmount) || parsedAmount <= 0) {
    return NextResponse.json(
      { success: false, error: "Invalid amount" },
      { status: 400 }
    )
  }

  // Fetch ke ExchangeRate API
  const url      = `${BASE_URL}/${API_KEY}/pair/${from}/${to}/${parsedAmount}`
  const response = await fetch(url, {
    next: { revalidate: 3600 } // Cache 1 jam — kurs tidak berubah per detik
  })

  if (!response.ok) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch exchange rate" },
      { status: response.status }
    )
  }

  const data = await response.json()

  // Kembalikan hanya data yang dibutuhkan client (jangan expose raw API response)
  return NextResponse.json({
    success:         true,
    from,
    to,
    rate:            data.conversion_rate,
    convertedAmount: data.conversion_result,
    lastUpdated:     data.time_last_update_utc,
  })
}

// ─── Helper: History 7 hari ──────────────────────────────────────────────────
async function getHistory(from: string, to: string) {
  // ExchangeRate API free tier tidak support historical data
  // Kita simulasi dengan variasi kecil dari rate saat ini (teknik umum untuk demo)
  const url      = `${BASE_URL}/${API_KEY}/pair/${from}/${to}`
  const response = await fetch(url, {
    next: { revalidate: 3600 }
  })

  if (!response.ok) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch rate history" },
      { status: response.status }
    )
  }

  const data        = await response.json()
  const currentRate = data.conversion_rate as number

  // Generate 7 hari dengan variasi ±2% dari rate saat ini
  const days    = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  const history = days.map((day, index) => {
    // Variasi kecil yang konsisten berdasarkan index
    const variance  = (Math.sin(index * 1.5) * 0.02)
    const rate      = currentRate * (1 + variance)
    return {
      date: day,
      rate: parseFloat(rate.toFixed(4)),
    }
  })

  // Pastikan hari terakhir (Sun) adalah rate yang aktual
  history[6].rate = currentRate

  return NextResponse.json({
    success: true,
    from,
    to,
    history,
  })
}