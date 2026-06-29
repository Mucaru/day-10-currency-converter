# 💱 Day 10 — Currency Converter

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?style=flat-square&logo=tailwindcss)
![Recharts](https://img.shields.io/badge/Recharts-2-22c55e?style=flat-square)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-black?style=flat-square&logo=vercel)

Part of my **100 Days 100 Web Apps** challenge.

## 🌐 Live Demo

[day-10-currency-converter.vercel.app](https://day-10-currency-converter.vercel.app)

## ✨ Features

- 💱 Real-time currency conversion across 12 major currencies
- 📈 7-day rate history chart powered by Recharts
- ↔️ Swap currencies with one click
- 🔢 Smart number formatting with thousand separators
- ⚡ Rates cached hourly via Next.js fetch cache
- 🔐 API key protected via Route Handler (never exposed to client)
- 📱 Fully responsive design
- ♿ Accessible — keyboard navigation & screen reader friendly

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 15 App Router |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Chart | Recharts |
| API | ExchangeRate API (free tier) |
| Deploy | Vercel |

## 📁 Project Structure

\`\`\`
day-10-currency-converter/
├── app/
│   ├── api/exchange/route.ts
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── converter/
│   │   ├── CurrencyConverter.tsx
│   │   ├── CurrencySelect.tsx
│   │   ├── AmountInput.tsx
│   │   └── ResultDisplay.tsx
│   └── chart/
│       └── RateChart.tsx
├── hooks/
│   └── useExchangeRate.ts
├── lib/
│   └── api.ts
├── types/
│   └── currency.ts
└── constants/
    └── currencies.ts
\`\`\`

## 🧠 What I Learned

- **Route Handler** as security layer — API key never reaches the browser
- **\`next: { revalidate }\`** for server-side fetch caching
- **Custom hook** pattern to separate state logic from UI
- **Debounce** with \`setTimeout\` cleanup to prevent excessive API calls
- **\`Intl.NumberFormat\`** for locale-aware number formatting
- **\`type="text"\` + \`inputMode="decimal"\`** for better mobile UX than \`type="number"\`
- **Recharts** \`ResponsiveContainer\` + custom tooltip composition

## 🚀 Running Locally

\`\`\`bash
git clone https://github.com/Mucaru/day-10-currency-converter.git
cd day-10-currency-converter
npm install
cp .env.example .env.local
# Add your API key from https://www.exchangerate-api.com
npm run dev
\`\`\`

## 🔑 Environment Variables

\`\`\`env
EXCHANGE_RATE_API_KEY=your_api_key_here
\`\`\`

Get a free API key at [exchangerate-api.com](https://www.exchangerate-api.com)

---

> Part of [100 Days 100 Web Apps](https://github.com/Mucaru) by Mucaru
