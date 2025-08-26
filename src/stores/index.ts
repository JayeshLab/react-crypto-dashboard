import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { Symbol, Ticker } from '@/types'
import defaultPair from '@/assets/defaultpair.json'

const LOCAL_STORAGE_KEY = 'next-crypto-currencies'

interface CryptoState {
  currencies: Symbol[]
  tickers: Map<string, Ticker>
  addCoinPair: (payload: Symbol) => void
  removeCoinPair: (symbol: string) => void
  updateTicker: (payload: Ticker) => void
  getSymbolById: (symbol: string) => Symbol | undefined
  getTickerById: (symbol: string) => Ticker | undefined
  hasTicker: (symbol: string) => boolean
}

export const useStore = create<CryptoState>()(
  persist(
    (set, get) => ({
      currencies: defaultPair,
      tickers: new Map(),
      addCoinPair: (payload) => {
        const { currencies, tickers } = get()
        const tick = tickers.get(payload.symbol)
        if (!tick) {
          set({ currencies: [...currencies, payload] })
        }
        set({ tickers: new Map(tickers).set(payload.symbol, { ...{ symbol: payload.symbol, pchg: 1 } }) })
      },
      removeCoinPair: (symbol) => {
        const { currencies, tickers } = get()
        tickers.delete(symbol)
        set({
          currencies: currencies.filter((s) => s.symbol !== symbol),
          tickers: new Map(tickers),
        })
      },
      updateTicker: (payload) => {
        const { tickers } = get()
        const tick = tickers.get(payload.symbol)
        if (tick && payload.price && tick.price) {
          payload.pchg = payload?.price > tick.price ? 1 : -1
        } else {
          payload.pchg = 1
        }
        set({ tickers: new Map(tickers).set(payload.symbol, payload) })
      },
      getSymbolById: (symbol) => {
        const { currencies } = get()
        return currencies.find((s) => s.symbol === symbol)
      },
      getTickerById: (symbol) => {
        const { tickers } = get()
        return tickers.get(symbol)
      },
      hasTicker: (symbol) => {
        const { tickers } = get()
        const tick = tickers.get(symbol)
        return tick && tick.price ? true : false
      },
    }),
    {
      name: LOCAL_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ currencies: state.currencies }),
    }
  )
)
