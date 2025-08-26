import type { Ticker } from "@/types";
import Api from "./api";

const wsApi = new Api();

const subscribeSymbol = function (symbol: string, updateTicker: (payload: Ticker) => void) {
  wsApi.onTicker(symbol, (data: unknown) => {
    const ticker = data as {
      c: string;
      q: string;
      P: string;
      p: string;
      h: string;
      l: string;
      o: string;
      E: number;
    };
    const tick: Ticker = {
      price: parseFloat(ticker.c),
      vol: parseFloat(ticker.q).toFixed(2),
      percent: parseFloat(ticker.P).toFixed(2),
      chg: ticker.p,
      high: ticker.h,
      low: ticker.l,
      open: ticker.o,
      time: ticker.E,
      symbol: symbol,
    };
    updateTicker(tick);
  });
};
const unSubscribeSymbol = function (symbol: string) {
  wsApi.closeSubscription("ticker", false, symbol);
};

const subscribeChart = function (symbol: string, interval: number) {
  wsApi.onKline(symbol, interval, () => {});
};
const unSubscribeChart = function (symbol: string, interval: number) {
  wsApi.closeSubscription("kline", false, symbol, interval);
};
export { subscribeSymbol, unSubscribeSymbol, subscribeChart, unSubscribeChart };
