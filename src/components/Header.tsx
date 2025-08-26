"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";
import styles from "./Header.module.scss";

const Header: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const isInfoView = pathname.startsWith("/view/");

  return (
    <header className={styles.pageHeader}>
      {isInfoView && (
        <button className={styles.backBtn} onClick={() => router.push("/")}>
          <b className={styles.leftArrow}></b>
        </button>
      )}
      <span className={styles.pageTitle}>REACT CRYPTO DASHBOARD</span>
    </header>
  );
};

export default Header;
