'use client';

import React, { useState, useEffect } from 'react';
import SearchableDropdown from '@/components/SearchableDropdown';
import CryptoBoard from '@/components/CryptoBoard';
import coins from '@/assets/group.json';
import { subscribeSymbol } from '@/services/binance';
import type { Coin, Coins } from '@/types';
import { useStore } from '@/stores';
import styles from './page.module.scss';

const DashBoard: React.FC = () => {
  const { addCoinPair, currencies, updateTicker } = useStore();
  const [quote, setQuote] = useState('BNB');
  const [baseCurrency, setBaseCurrency] = useState<string | null>(null);

  const currencyList = coins as Coins;
  const quoteOptions = Object.keys(coins);
  const currencyOptions = currencyList[quote]?.pairs || [];

  const resetBase = () => {
    setBaseCurrency(null);
  };

  const clear = () => {
    localStorage.clear();
    window.location.reload();
  };

  const addCoinPairHandler = () => {
    if (baseCurrency) {
      const symbol = `${baseCurrency}${quote}`;
      const coin: Coin | undefined = currencyOptions.find((c) => c.key === baseCurrency);
      if (coin) {
        subscribeSymbol(symbol, updateTicker);
        addCoinPair({
          symbol: symbol,
          base: baseCurrency,
          quote: quote,
          name: coin.name,
          img: coin.img,
        });
      }
    }
  };

  useEffect(() => {
    // Subscribe to all stored currencies on start
    if (currencies) {
      currencies.forEach((currency) => {
        subscribeSymbol(currency.symbol, updateTicker);
      });
    }
  }, [currencies, updateTicker]);

  return (
    <div className={styles.contentBox}>
      <div className={styles.menuBar}>
        <SearchableDropdown
          options={currencyOptions}
          valueKey="key"
          labelKey="name"
          value={baseCurrency}
          onChange={(val) => setBaseCurrency(val)}
          placeholder="Select Token"
        />
        <span className={styles.slash}>/</span>
        <SearchableDropdown
          options={quoteOptions}
          value={quote}
          searchable={false}
          onChange={(val) => {
            setQuote(val);
            resetBase();
          }}
        />
        <button className={styles.addBtn} onClick={addCoinPairHandler}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            viewBox="0 0 16 16"
          >
            <path
              fillRule="evenodd"
              d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2"
            />
          </svg>
        </button>
      </div>
      <CryptoBoard />
      <button className={styles.clearBtn} onClick={clear}>
        Clear All
      </button>
    </div>
  );
};

export default DashBoard;
