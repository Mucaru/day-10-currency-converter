import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title:       "Currency Converter — Real-time Exchange Rates",
  description: "Convert currencies instantly with real-time exchange rates and 7-day history charts.",
  keywords:    ["currency converter", "exchange rate", "forex", "USD to IDR"],
  openGraph: {
    title:       "Currency Converter",
    description: "Real-time exchange rates with 7-day history",
    type:        "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`
          ${geistSans.variable} ${geistMono.variable}
          min-h-screen bg-zinc-50 font-sans antialiased
          dark:bg-zinc-950
        `}
      >
        {children}
      </body>
    </html>
  )
}