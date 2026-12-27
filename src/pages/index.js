import React, { useEffect, useState } from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useGlobalData from "@docusaurus/useGlobalData";
import styles from "./index.module.css";

function VisitorCounter() {
  const [count, setCount] = useState(null);
  useEffect(() => {
    fetch("https://bezimienny111.goatcounter.com/counter/TOTAL.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setCount(data?.count ?? null))
      .catch(() => setCount(null));
  }, []);
  if (count === null) return null;
  return (
    <p className={styles.visitorCount}>
      👁️ Łączna liczba odwiedzin: <strong>{count}</strong>
    </p>
  );
}

function SefarisMods() {
  const [mods, setMods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const gameMap = {
    0: "Gothic I",
    1: "Gothic II: NK",
    2: "Gothic 3",
    3: "Skyrim",
    4: "Gothic Online",
    5: "Gothic III: ZB",
    6: "Risen",
  };

  useEffect(() => {
    fetch("https://api.sefaris.eu/public/mod?take=6")
      .then((res) => res.json())
      .then((data) => {
        const items = (data.items || []).map((mod) => {
          const tags = (mod.tags || []).map((t) => t.name);
          const type = tags.includes("Total-conversion")
            ? "Total Conversion"
            : tags.includes("Addon")
              ? "Addon"
              : null;
          const date = mod.lastUpdateDate
            ? new Date(mod.lastUpdateDate).toLocaleDateString("pl-PL")
            : null;
          return {
            name: mod.name,
            platform: gameMap[mod.game] || "Gothic",
            version: mod.version,
            href: `/${mod.externalId}`,
            type,
            date,
          };
        });
        setMods(items);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  if (error) return null;

  return (
    <section className={styles.sefarisSection}>
      <h2 className={styles.sefarisTitle}>Najnowsze modyfikacje</h2>
      <p className={styles.sefarisSubtitle}>
        via{" "}
        <a href="https://sefaris.eu/" target="_blank" rel="noopener noreferrer">
          sefaris.eu
        </a>
      </p>
      {loading ? (
        <p className={styles.sefarisLoading}>Ładowanie…</p>
      ) : (
        <ul className={styles.sefarisList}>
          {mods.map((mod, i) => (
            <li key={i}>
              <a
                href={`https://sefaris.eu${mod.href}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.sefarisItem}
              >
                <span className={styles.sefarisRow}>
                  <span className={styles.sefarisName}>{mod.name}</span>
                  {mod.type && (
                    <span className={styles.sefarisType}>{mod.type}</span>
                  )}
                </span>
                <span className={styles.sefarisRow}>
                  <span className={styles.sefarisPlatform}>{mod.platform}</span>
                  <span className={styles.sefarisVersion}>
                    <span className={styles.sefarisVersionDot} />
                    {mod.version}
                  </span>
                </span>
                {mod.date && (
                  <span className={styles.sefarisRow}>
                    <span className={styles.sefarisDate}>Data: {mod.date}</span>
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function PostCard({ title, date, permalink, description, badge }) {
  return (
    <Link to={permalink} className={styles.card}>
      <span className={styles.cardBadge}>{badge}</span>
      <h3 className={styles.cardTitle}>{title}</h3>
      {description && <p className={styles.cardDescription}>{description}</p>}
      <span className={styles.cardDate}>{date}</span>
    </Link>
  );
}

function LatestPosts() {
  const globalData = useGlobalData();
  const pluginData = globalData?.["blog-global-data"]?.["default"] ?? {};
  const blogData = pluginData.defaultBlogPosts ?? [];
  const newsyData = pluginData.newsyBlogPosts ?? [];

  const blogPosts = blogData.slice(0, 3).map((p) => ({
    ...p.metadata,
    badge: "Blog",
  }));
  const newsyPosts = newsyData.slice(0, 3).map((p) => ({
    ...p.metadata,
    badge: "News",
  }));

  const combined = [...newsyPosts, ...blogPosts]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);

  const placeholders = [
    {
      badge: "News",
      title: "Wkrótce nowy wpis…",
      description:
        "Śledź stronę, aby nie przegapić najnowszych wieści ze świata Mrocznych Tajemnic.",
    },
    {
      badge: "Blog",
      title: "Wkrótce nowy wpis…",
      description:
        "Tutaj pojawią się artykuły i analizy dotyczące modyfikacji.",
    },
    {
      badge: "News",
      title: "Wkrótce nowy wpis…",
      description: "Bądź na bieżąco z aktualnościami ze świata Gothic.",
    },
    {
      badge: "Blog",
      title: "Wkrótce nowy wpis…",
      description:
        "Już niedługo znajdziesz tu ciekawe treści o modyfikacjach do Gothic.",
    },
    {
      badge: "News",
      title: "Wkrótce nowy wpis…",
      description: "Nowe informacje pojawią się wkrótce — zaglądaj regularnie!",
    },
    {
      badge: "Blog",
      title: "Wkrótce nowy wpis…",
      description: "Przygotowujemy kolejne wpisy. Zostań z nami!",
    },
  ];

  // Fill remaining slots with placeholders up to 6 cards
  const cards = [...combined, ...placeholders.slice(combined.length)].slice(
    0,
    6,
  );

  return (
    <section className={styles.latestSection}>
      <h2 className={styles.latestTitle}>Najnowsze wpisy na blogach</h2>
      <div className={styles.cardGrid}>
        {cards.map((post, i) =>
          post.permalink ? (
            <PostCard
              key={post.permalink}
              title={post.title}
              date={post.formattedDate}
              permalink={post.permalink}
              description={post.description}
              badge={post.badge}
            />
          ) : (
            <div key={i} className={styles.cardPlaceholder}>
              <span className={styles.cardBadge}>{post.badge}</span>
              <h3 className={styles.cardTitle}>{post.title}</h3>
              <p className={styles.cardDescription}>{post.description}</p>
            </div>
          ),
        )}
      </div>
    </section>
  );
}

function Home() {
  return (
    <Layout
      title="Mroczne Tajemnice"
      description="Strona poświęcona modyfikacji Mroczne Tajemnice"
    >
      <main className={styles.mainContent}>
        <div className={styles.contentBox}>
          <h1 className="mt-page-heading">Mroczne Tajemnice</h1>
          <p className={styles.description}>
            Strona poświęcona modyfikacji <strong>Mroczne Tajemnice</strong> i
            jej rozwinięciu <strong>Mroczne Tajemnice 2.5</strong> oraz serii{" "}
            <strong>Gothic</strong>.
          </p>
          <p className={styles.author}>
            Prowadzona przez{" "}
            <strong>
              <a
                href="https://www.youtube.com/@Bezimienny111"
                target="_blank"
                rel="noopener noreferrer"
              >
                Bezimienny111
              </a>
            </strong>
            .
          </p>
          <p className={styles.credits}>
            Mod oryginalnie stworzony przez zespół{" "}
            <a
              href="https://poziomkaz.pl/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/img/images/POZIOMKAZ.png"
                alt="PoziomkaZ"
                style={{
                  height: "22px",
                  verticalAlign: "middle",
                  marginRight: "6px",
                }}
              />
              PoziomkaZ
            </a>
            .
          </p>
        </div>
        <div className={styles.homeRow}>
          <LatestPosts />
          <SefarisMods />
        </div>
        <VisitorCounter />
      </main>
    </Layout>
  );
}

export default Home;
