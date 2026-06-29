"use client"

import { useState, useCallback, useEffect } from "react"
import { fetchExchangeRate, fetchRateHistory } from "@/lib/api"
import { DEFAULT_FROM_CURRENCY, DEFAULT_TO_CURRENCY } from "@/constants/currencies"
import { ConverterState } from "@/types/currency"

export function useExchangeRate() {
  const [state, setState] = useState<ConverterState>({
    amount:           "1",
    fromCurrency:     DEFAULT_FROM_CURRENCY,
    toCurrency:       DEFAULT_TO_CURRENCY,
    result:           null,
    history:          [],
    isLoading:        false,
    isLoadingHistory: false,
    error:            null,
  })

  // ─── Convert mata uang ──────────────────────────────────────────────────────
  const convert = useCallback(async (
    from: string,
    to: string,
    amount: string
  ) => {
    // Set loading, clear error sebelumnya
    setState(prev => ({ ...prev, isLoading: true, error: null }))

    try {
      const data = await fetchExchangeRate(from, to, amount)
      setState(prev => ({ ...prev, result: data, isLoading: false }))
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong"
      setState(prev => ({ ...prev, error: message, isLoading: false, result: null }))
    }
  }, [])

  // ─── Fetch history chart ────────────────────────────────────────────────────
  const loadHistory = useCallback(async (from: string, to: string) => {
    setState(prev => ({ ...prev, isLoadingHistory: true }))

    try {
      const data = await fetchRateHistory(from, to)
      setState(prev => ({ ...prev, history: data.history, isLoadingHistory: false }))
    } catch {
      // History gagal tidak perlu show error besar — cukup clear data
      setState(prev => ({ ...prev, history: [], isLoadingHistory: false }))
    }
  }, [])

  // ─── Handler: user ubah amount ──────────────────────────────────────────────
  const handleAmountChange = useCallback((value: string) => {
    // Hanya allow angka dan satu titik desimal
    if (value !== "" && !/^\d*\.?\d*$/.test(value)) return
    setState(prev => ({ ...prev, amount: value }))
  }, [])

  // ─── Handler: user ubah mata uang ──────────────────────────────────────────
  const handleFromChange = useCallback((code: string) => {
    setState(prev => ({ ...prev, fromCurrency: code }))
  }, [])

  const handleToChange = useCallback((code: string) => {
    setState(prev => ({ ...prev, toCurrency: code }))
  }, [])

  // ─── Handler: swap FROM ↔ TO ────────────────────────────────────────────────
  const handleSwap = useCallback(() => {
    setState(prev => ({
      ...prev,
      fromCurrency: prev.toCurrency,
      toCurrency:   prev.fromCurrency,
      result:       null,
    }))
  }, [])

  // ─── Auto-convert saat from, to, atau amount berubah ───────────────────────
  useEffect(() => {
    const { fromCurrency, toCurrency, amount } = state

    // Jangan fetch kalau amount kosong atau bukan angka valid
    const parsed = parseFloat(amount)
    if (!amount || isNaN(parsed) || parsed <= 0) return

    // Debounce 500ms — tunggu user selesai ketik dulu
    const timer = setTimeout(() => {
      convert(fromCurrency, toCurrency, amount)
      loadHistory(fromCurrency, toCurrency)
    }, 500)

    return () => clearTimeout(timer)
  }, [state.fromCurrency, state.toCurrency, state.amount])

  return {
    // State — data yang dibutuhkan component
    ...state,

    // Actions — fungsi yang bisa dipanggil component
    handleAmountChange,
    handleFromChange,
    handleToChange,
    handleSwap,
    convert,
  }
}