import React from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useGlobalData from "@docusaurus/useGlobalData";
import styles from "./pluginy-union.module.css";

function PluginCard({ plugin }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{plugin.name}</h3>
        <p className={styles.cardDescription}>{plugin.description}</p>

        {plugin.authorQuote && (
          <div className={styles.authorQuote}>
            <span className={styles.quoteAuthor}>
              {plugin.authorQuote.author}:
            </span>{" "}
            <span className={styles.quoteText}>
              „
              {plugin.authorQuote.text.length > 150
                ? plugin.authorQuote.text.slice(0, 147) + "…"
                : plugin.authorQuote.text}
              "
            </span>
          </div>
        )}

        <div className={styles.cardFooter}>
          {plugin.sourceUrl && (
            <a
              href={plugin.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.sourceButton}
            >
              📥 {plugin.sourceLabel || "Pobierz"}
            </a>
          )}
          <Link to={plugin.blogPostUrl} className={styles.readMore}>
            Czytaj więcej →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PluginyUnion() {
  const globalData = useGlobalData();
  const { pluginCatalog = [] } = globalData["blog-global-data"]?.default || {};

  return (
    <Layout
      title="Pluginy Union"
      description="Katalog użytecznych pluginów pod Uniona do Gothica"
    >
      <main className={styles.mainContent}>
        <div className={styles.headerBox}>
          <h1 className={styles.pageTitle}>Pluginy Union</h1>
          <p className={styles.pageSubtitle}>
            Katalog użytecznych pluginów pod Uniona — automatycznie
            aktualizowany na podstawie wpisów z sekcji Newsy.
          </p>
        </div>

        {pluginCatalog.length === 0 ? (
          <div className={styles.emptyState}>
            <p>Brak pluginów w katalogu. Wkrótce się pojawią!</p>
          </div>
        ) : (
          <>
            <div className={styles.pluginCount}>
              Znalezionych pluginów: <strong>{pluginCatalog.length}</strong>
            </div>
            <div className={styles.grid}>
              {pluginCatalog.map((plugin, i) => (
                <PluginCard key={`${plugin.name}-${i}`} plugin={plugin} />
              ))}
            </div>
          </>
        )}

        <div className={styles.footerNote}>
          <p>
            Katalog jest generowany automatycznie z wpisów otagowanych{" "}
            <strong>Pluginy</strong> w sekcji{" "}
            <Link to="/newsy/tags/pluginy">Newsy</Link>.
          </p>
        </div>
      </main>
    </Layout>
  );
}
