import React, { useState, useMemo } from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import styles from "./omt.module.css";

const lessonsData = [
  {
    number: 1,
    title: "Oddzielne instancje pancerzy dla gracza i NPC",
    content: (
      <>
        <p>
          Jeżeli pancerze dla gracza wykorzystują mechanikę wymagań statystyk do
          założenia, a te pancerze są również noszone przez NPC — lepszą
          praktyką jest stworzenie <strong>oddzielnych instancji</strong>: dla
          gracza (z wymaganiami) oraz dla NPC (bez wymagań).
        </p>
        <p>
          <strong>Dlaczego?</strong> Łatwo pominąć lub zapomnieć zmienić
          statystyki NPC, przez co nie będą w stanie nosić pancerzy.
        </p>
      </>
    ),
    source: "O magii i ekonomii",
    sourceLink: "/blog/magia-ekonomia-mt-25",
    category: "Mechaniki",
  },
  {
    number: 2,
    title: "Testerzy znający moda to za mało",
    content: (
      <>
        <p>
          Testerzy sobie radzili z kosztami i rozgrywką, zaś po premierze
          okazało się, że gracze mieli ogromne problemy z kosztami nauki.
        </p>
        <p>
          Skąd wzięło się to „zderzenie z rzeczywistością"? Testerzy zbyt dobrze
          poznali już moda po zmianach — wiedzieli, gdzie co jest i jak zarobić.
          Było to mocne niedoszacowanie i nauka dla mnie, że{" "}
          <strong>
            w ramach testów dobrze jest poszukać testerów, którzy nie znają moda
          </strong>
          .
        </p>
      </>
    ),
    source: "O magii i ekonomii",
    sourceLink: "/blog/magia-ekonomia-mt-25",
    category: "Testowanie",
  },
];

// Wyciągnij unikalne kategorie
const allCategories = [...new Set(lessonsData.map((l) => l.category))];

function LessonCard({ number, title, content, source, sourceLink, category }) {
  return (
    <div
      id={`lesson-${number}`}
      className="lesson-learn"
      style={{ marginBottom: "1.5rem" }}
    >
      <div className="lesson-learn-header">
        <span className="lesson-learn-icon">💡</span>
        <span className="lesson-learn-title">Lesson Learned #{number}</span>
        {category && (
          <span
            style={{
              marginLeft: "auto",
              fontSize: "0.75rem",
              fontWeight: 600,
              color: "#c8a87a",
              background: "rgba(200, 168, 122, 0.15)",
              border: "1px solid rgba(200, 168, 122, 0.3)",
              borderRadius: "4px",
              padding: "0.1rem 0.5rem",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            {category}
          </span>
        )}
      </div>
      <div className="lesson-learn-content">
        <h4 style={{ color: "#f0c060", marginTop: 0, marginBottom: "0.5rem" }}>
          {title}
        </h4>
        {content}
        {sourceLink && (
          <p
            style={{
              marginTop: "0.8rem",
              marginBottom: 0,
              fontSize: "0.82rem",
              color: "#a08060",
            }}
          >
            📝 Źródło:{" "}
            <Link to={sourceLink} style={{ color: "#c8a87a" }}>
              {source}
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}

function TagFilter({ categories, activeCategory, onSelect }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "0.5rem",
        marginBottom: "1.5rem",
      }}
    >
      <button
        onClick={() => onSelect(null)}
        style={{
          display: "inline-block",
          background: !activeCategory
            ? "rgba(122, 74, 30, 0.45)"
            : "rgba(30, 15, 8, 0.85)",
          border: `1px solid ${!activeCategory ? "#c8a87a" : "rgba(200, 168, 122, 0.4)"}`,
          borderRadius: "6px",
          padding: "0.25rem 0.75rem",
          fontSize: "0.85rem",
          fontWeight: 600,
          color: !activeCategory ? "#f0c060" : "#c8a87a",
          cursor: "pointer",
          transition: "background 0.2s, border-color 0.2s",
        }}
      >
        Wszystkie
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          style={{
            display: "inline-block",
            background:
              activeCategory === cat
                ? "rgba(122, 74, 30, 0.45)"
                : "rgba(30, 15, 8, 0.85)",
            border: `1px solid ${activeCategory === cat ? "#c8a87a" : "rgba(200, 168, 122, 0.4)"}`,
            borderRadius: "6px",
            padding: "0.25rem 0.75rem",
            fontSize: "0.85rem",
            fontWeight: 600,
            color: activeCategory === cat ? "#f0c060" : "#c8a87a",
            cursor: "pointer",
            transition: "background 0.2s, border-color 0.2s",
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default function LessonsLearn() {
  const [activeCategory, setActiveCategory] = useState(null);

  const filteredLessons = useMemo(
    () =>
      activeCategory
        ? lessonsData.filter((l) => l.category === activeCategory)
        : lessonsData,
    [activeCategory],
  );

  return (
    <Layout
      title="Lessons Learned z produkcji MT 2.5"
      description="Lekcje wyniesione z tworzenia Mrocznych Tajemnic 2.5"
    >
      <div className={styles.pageWrapper}>
        <div className={styles.container}>
          <h1 className={styles.title}>Lessons Learned z produkcji MT 2.5</h1>
          <p className={styles.subtitle}>
            Zbiór lekcji i wniosków wyniesionych z tworzenia Mrocznych Tajemnic
            2.5 — zebrane z wpisów na blogu
          </p>

          <div
            style={{
              maxWidth: "860px",
              margin: "2rem auto 0",
              background: "rgba(20, 10, 5, 0.9)",
              border: "2px solid #7a4a1e",
              borderRadius: "12px",
              padding: "2rem 2.5rem",
              boxShadow: "0 4px 32px rgba(0, 0, 0, 0.7)",
            }}
          >
            <div className="blog-note" style={{ marginBottom: "1.5rem" }}>
              <p>
                Ta strona automatycznie zbiera wszystkie sekcje{" "}
                <strong>Lesson Learned</strong> z wpisów na Blogu MT. W miarę
                publikowania nowych artykułów lista będzie się rozrastać.
              </p>
            </div>

            <h3
              style={{
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "#c8a87a",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                marginBottom: "0.6rem",
              }}
            >
              Filtruj po kategorii
            </h3>
            <TagFilter
              categories={allCategories}
              activeCategory={activeCategory}
              onSelect={setActiveCategory}
            />

            {filteredLessons.map((lesson) => (
              <LessonCard key={lesson.number} {...lesson} />
            ))}

            <p
              style={{
                textAlign: "center",
                color: "#a08060",
                fontStyle: "italic",
                marginTop: "2rem",
              }}
            >
              Kolejne lekcje pojawią się wraz z nowymi wpisami na blogu…
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
