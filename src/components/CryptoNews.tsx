import React, { useState, useEffect } from "react";
import { ago } from "@/util/utility";
import styles from "./CryptoNews.module.scss";

interface Article {
  id: string;
  url: string;
  imageurl: string;
  title: string;
  body: string;
  source_info: { name: string };
  published_on: number;
}

const CryptoNews: React.FC = () => {
  const [news, setNews] = useState<Article[]>([]);

  const getNews = async () => {
    try {
      const response = await fetch("https://min-api.cryptocompare.com/data/v2/news/?lang=EN");
      if (response.ok) {
        const json = await response.json();
        setNews(json["Data"]);
      }
    } catch (error) {
      console.error("Error fetching news:", error);
    }
  };

  const truncateText = (value: string) => {
    if (value.length > 135) {
      const substr = value.substring(0, 135);
      return substr.substring(0, substr.lastIndexOf(" ")) + " ...";
    } else {
      return value;
    }
  };

  const time_since = (val: number) => {
    if (val) {
      return ago(val);
    } else {
      return "";
    }
  };

  useEffect(() => {
    getNews();
    const interval = setInterval(() => {
      getNews();
    }, 120000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.news}>
      <header className={styles.newsHeader}>Latest News</header>
      <div className={styles.newsBlock}>
        {news.map((article) => (
          <div className={styles.newsItem} key={article.id}>
            <div className={styles.thumbImg}>
              <a href={article.url} target="_blank" rel="noopener noreferrer">
                <img src={article.imageurl} alt={article.title} />
              </a>
            </div>
            <div>
              <h6 className={styles.newsTitle}>
                <a href={article.url} target="_blank" rel="noopener noreferrer">
                  {article.title}
                </a>
              </h6>
              <p dangerouslySetInnerHTML={{ __html: truncateText(article.body) }}></p>
              <div className={styles.newsData}>
                <div className={styles.newsSource}>{article.source_info.name}</div>
                <div className={styles.newsDate}>{time_since(article.published_on)}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CryptoNews;
