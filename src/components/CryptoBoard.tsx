'use client';

import React from 'react';
import { useStore } from '@/stores';
import CurrencyCard from './CurrencyCard';
import styles from './CryptoBoard.module.scss';

const CryptoBoard: React.FC = () => {
  const { currencies } = useStore();

  return (
    <div className={styles.board}>
      {currencies.map((curr) => (
        <div className={styles.cardBlock} key={curr.symbol}>
          <CurrencyCard pair={curr.symbol} info={curr} />
        </div>
      ))}
    </div>
  );
};

export default CryptoBoard;
