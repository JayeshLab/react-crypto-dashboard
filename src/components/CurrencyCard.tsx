import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/stores';
import { unSubscribeSymbol } from '@/services/binance';
import type { Symbol } from '@/types';
import SparkLine from './SparkLine';
import useClickOutside from '@/hooks/useClickOutside';
import styles from './CurrencyCard.module.scss';

interface Props {
  pair: string;
  info: Symbol;
}

const CurrencyCard: React.FC<Props> = ({ pair, info }) => {
  const router = useRouter();
  const { getTickerById, removeCoinPair } = useStore();
  const ticker = getTickerById(pair);
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const iconurl = `https://www.cryptocompare.com${info.img}`;

  const onMenu = () => {
    setShowMenu(true);
  };

  const removeCard = () => {
    setShowMenu(false);
    unSubscribeSymbol(info.symbol);
    removeCoinPair(info.symbol);
  };

  const openMenu = () => {
    setShowMenu(false);
    router.push(`/view/${info.symbol}`);
  };

  const closeMenu = () => {
    setShowMenu(false);
  };

  useClickOutside(menuRef, closeMenu);

  return (
    <div className={styles.coinBox} onDoubleClick={openMenu}>
      <div className="row g-0 coin-info">
        <div className="col-7">
          <div className="font-weight-bold">{info.name}</div>
          <div className="row g-0 mt-1">
            <div className={`col-4 ${styles.boxIcon}`}>
              <span style={{ backgroundImage: `url(${iconurl})` }}></span>
            </div>
            <div className="col-8 text-left">
              <div>
                <b>{info.base}</b>/{info.quote}
              </div>
              {ticker?.price && (
                <div className={styles.coinPrice}>
                  {ticker.price}
                  <span style={{ fontSize: 'x-small', fontWeight: 700, paddingLeft: '3px' }}>
                    {info.quote}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
        {ticker?.price && (
          <div
            className={`col-5 text-right ${
              ticker?.percent && parseFloat(ticker.percent) < 0 ? styles.down : styles.up
            }`}
          >
            <div className={styles.coinPer}>
              <div className={styles.indicator}></div>
              <span>{ticker.percent}%</span>
            </div>
            <div className={styles.coinChg}>
              {ticker.chg ? parseFloat(ticker.chg).toFixed(info.quote === 'USDT' ? 3 : 8) : ''}
            </div>
            <div className="text-dark">
              <span className="text-secondary">Vol:</span> <span>{ticker.vol}</span>
            </div>
          </div>
        )}
      </div>
      <div
        ref={menuRef}
        className={`${styles.ddContainer} ${showMenu ? styles.show : ''}`}
      >
        <span role="button" className={styles.menuBtn} onClick={onMenu}>
          <span className={styles.ellipsis} aria-hidden="true"></span>
        </span>
        {showMenu && (
          <div className={styles.ddMenu}>
            <span className={styles.ddItem} onClick={openMenu}>
              Open
            </span>
            <span className={styles.ddItem} onClick={removeCard}>
              Delete
            </span>
          </div>
        )}
      </div>
      {ticker?.price && (
        <div className={styles.sparklineChart}>
          <SparkLine cdata={ticker.price} width={380} height={90} />
        </div>
      )}
    </div>
  );
};

export default CurrencyCard;
