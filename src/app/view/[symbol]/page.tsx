"use client";

import React, { useEffect } from "react";
import { useStore } from "@/stores";
import { subscribeSymbol } from "@/services/binance";
import CoinCharts from "@/components/CoinCharts";
import CryptoNews from "@/components/CryptoNews";
import styles from "./page.module.scss";

type Props = {
  params: {
    symbol: string;
  };
  searchParams?: { [key: string]: string | string[] | undefined };
};

const InfoView = async ({ params }: Props) => {
  const { symbol } = params;
  const { getSymbolById, getTickerById, updateTicker } = useStore();
  const currency = getSymbolById(symbol);
  const ticker = getTickerById(symbol);

  useEffect(() => {
    if (!ticker) {
      subscribeSymbol(symbol, updateTicker);
    }
  }, [ticker, symbol, updateTicker]);

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const priceformat = (value: string | undefined) => (value ? parseFloat(value).toLocaleString() : "");

  const timeformat = (value: number | undefined) => {
    if (value) {
      const dt = new Date(value);
      return `${dt.getDate()} ${months[dt.getMonth()]} ${dt.toTimeString().split(" ")[0]}`;
    }
    return "";
  };

  if (!currency || !ticker) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container-fluid">
      <div className="row flex-xl-nowrap">
        <div className="col">
          <div className="row">
            <div className="col-md-8 mb-3">
              <div className={styles.infoCard}>
                <div className="row">
                  <div className="col">
                    <span
                      className={styles.coinImg}
                      style={{
                        backgroundImage: `url('https://www.cryptocompare.com${currency.img}')`,
                      }}
                    ></span>
                    <div className={styles.coinName}>
                      {currency.name} ({currency.base}) / <span className="small">{currency.quote}</span>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <span className={styles.price} style={{ color: ticker.pchg && ticker.pchg > 0 ? "green" : "red" }}>
                      {ticker.price}
                      <span className="x-small"> {currency.quote}</span>
                    </span>
                  </div>
                  <div className={`col-md-6 ${styles.chgBlock} ${ticker.percent && parseFloat(ticker.percent) < 0 ? styles.down : styles.up}`}>
                    <div className="text-dark small text-right">24h Chg</div>
                    <div className="text-right d-flex justify-content-end">
                      <span className={styles.indicator}></span>
                      <span>{ticker.percent}%</span>
                    </div>
                    <div className={`${styles.iconChg} text-right`}>
                      {ticker.chg ? parseFloat(ticker.chg).toFixed(currency.quote === "USDT" ? 3 : 8) : ""}
                      <span className="x-small">{currency.quote}</span>
                    </div>
                  </div>
                  <div className="col-12 x-small">{timeformat(ticker.time)}</div>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className={`${styles.infoCard} justify-content-center`}>
                <div>
                  <span className={styles.infoLabel}>24H OPEN </span>
                  {priceformat(ticker.open?.toString())}
                  <span className="small"> {currency.quote}</span>
                </div>
                <div>
                  <span className={styles.infoLabel}>24H HIGH </span>
                  {priceformat(ticker?.high?.toString())}
                  <span className="small"> {currency.quote}</span>
                </div>
                <div>
                  <span className={styles.infoLabel}>24H LOW </span>
                  {priceformat(ticker.low?.toString())}
                  <span className="small"> {currency.quote}</span>
                </div>
                <div>
                  <span className={styles.infoLabel}>24H VOL </span>
                  {ticker.vol}
                  <span className="small"> {currency.base}</span>
                </div>
              </div>
            </div>
            <div className="col-12 mb-3">
              <CoinCharts symbol={symbol}></CoinCharts>
            </div>
          </div>
        </div>
        <div className={`col ${styles.newsSection}`}>
          <CryptoNews></CryptoNews>
        </div>
      </div>
    </div>
  );
};

export default InfoView;
