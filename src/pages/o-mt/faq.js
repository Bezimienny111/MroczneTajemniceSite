import React, { useState } from "react";
import Layout from "@theme/Layout";
import useTocHighlight from "../../hooks/useTocHighlight";
import styles from "./omt.module.css";

const hintBoxStyle = {
  background: "rgba(20,10,5,0.6)",
  border: "1px solid rgba(122,74,30,0.5)",
  borderRadius: "8px",
  padding: "0.8rem 1.2rem",
  margin: "0.5rem 0 1.5rem 0",
  color: "#c8a87a",
  fontSize: "0.9rem",
  lineHeight: 1.6,
};

function FaqItem({ question, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        marginBottom: "0.75rem",
        border: "1px solid rgba(122,74,30,0.4)",
        borderRadius: "8px",
        overflow: "hidden",
      }}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          width: "100%",
          textAlign: "left",
          background: open ? "rgba(30,15,5,0.85)" : "rgba(20,10,5,0.6)",
          border: "none",
          padding: "0.7rem 1rem",
          color: "#f0c060",
          fontSize: "0.95rem",
          fontWeight: 600,
          cursor: "pointer",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <span>{question}</span>
        <span style={{ fontSize: "0.8rem", opacity: 0.7, flexShrink: 0 }}>
          {open ? "▲" : "▼"}
        </span>
      </button>
      {open && (
        <div
          style={{
            padding: "0.75rem 1rem",
            color: "#c8a87a",
            fontSize: "0.9rem",
            lineHeight: 1.7,
            background: "rgba(15,8,3,0.5)",
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const sections = [
    { id: "o-stronie", label: "O tej stronie" },
    { id: "faq", label: "FAQ — często zadawane pytania" },
    { id: "raq", label: "RAQ — rzadko zadawane pytania" },
  ];

  const { activeId, handleTocClick } = useTocHighlight(sections);

  return (
    <Layout
      title="FAQ i RAQ MT 2.5"
      description="FAQ i RAQ Mrocznych Tajemnic 2.5"
    >
      <div className={styles.pageWrapper}>
        <div className={styles.container}>
          <h1 className={styles.title}>FAQ i RAQ MT 2.5</h1>
          <p className={styles.subtitle}>
            Często i rzadko zadawane pytania dotyczące Mrocznych Tajemnic 2.5
          </p>
          <div className={styles.contentWithSidebar}>
            <nav className={styles.toc}>
              <h2 className={styles.tocTitle}>Spis treści</h2>
              <ul className={styles.tocList}>
                {sections.map(({ id, label, indent }) => (
                  <li key={id} className={indent ? styles.tocIndent : ""}>
                    <a
                      href={`#${id}`}
                      className={activeId === id ? styles.tocActive : ""}
                      onClick={() => handleTocClick(id)}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className={styles.content}>
              {/* ═══════════════ O STRONIE ═══════════════ */}
              <div id="o-stronie">
                <h2 className={styles.sectionTitle}>O tej stronie</h2>
              </div>

              <div style={hintBoxStyle}>
                <strong style={{ color: "#f0c060" }}>FAQ</strong> (ang.{" "}
                <em>Frequently Asked Questions</em>) to zbiór{" "}
                <strong>często zadawanych pytań</strong> dotyczących Mrocznych
                Tajemnic 2.5 — od kwestii technicznych, przez zagadnienia
                fabularne, aż po pytania o samą produkcję i plany na przyszłość.
              </div>

              <div style={hintBoxStyle}>
                <strong style={{ color: "#f0c060" }}>RAQ</strong> (ang.{" "}
                <em>Rarely Asked Questions</em>) to z kolei zbiór{" "}
                <strong>rzadko zadawanych pytań</strong> — takich, które
                pojawiają się sporadycznie, ale zasługują na konkretną
                odpowiedź. Znajdziesz tu ciekawostki, szczegóły znane nielicznym
                i kwestie, o które trudno trafić w zwykłej rozmowie.
              </div>

              <p
                style={{
                  color: "#a08060",
                  fontSize: "0.88rem",
                  marginBottom: "2rem",
                }}
              >
                Obie sekcje będą na bieżąco rozwijane wraz z postępem prac nad
                MT 2.5 i pytaniami napływającymi od społeczności.
              </p>

              {/* ═══════════════ FAQ ═══════════════ */}
              <div id="faq">
                <h2 className={styles.sectionTitle}>
                  FAQ — często zadawane pytania
                </h2>
              </div>

              <FaqItem question="Dlaczego musimy dołączyć do strażników kopalni i zostać przywódcą tego obozu?">
                W Mrocznych Tajemnicach obóz strażników kopalni był dużą
                nowością - czwartym obozem z mocno rozbudowaną fabułą. W drugim
                rozdziale mieliśmy możliwość dołączenia do niego, a następnie, w
                ramach fabuły, przejęcia w nim władzy. Od samego początku prac
                nad MT 2.5 moim celem było, aby wszelkie zmiany fabularne
                stanowiły solidną podstawę pod potencjalną kontynuację — dlatego
                postanowiłem lepiej uspójnić tę historię. Nowe wątki dodane w
                piątym rozdziale rozwijają ponadto motyw Bezimiennego jako
                przywódcy obozu i spinają całą historię w jedną całość,
                podsumowując dotychczasowe wydarzenia i znajomości jakie zawarł
                główny bohater. Poza tym uważam, że większość graczy i tak
                dołączała do tego obozu — ze względu na nowe zadania, możliwość
                zostania przywódcą, no i wiadomo: exp to exp!
              </FaqItem>

              <FaqItem question="Dlaczego nie ma drogi Beliara?">
                Przypomnijmy sobie, jak ta droga w ogóle wyglądała. Najpierw
                zdradzamy Pradawnych, a potem i tak zostajemy zdradzeni przez
                Uriziela — decyzja o jej obraniu była więc całkowicie
                bezsensowna, a przy okazji traciliśmy nauczycieli, jakimi byli
                Pradawni. Co więcej, nie bez powodu mówi się o lore Gothica: w
                pierwszej części gry Bezimienny jest wybrańcem Innosa, toteż
                stawanie po stronie Beliara nie ma praktycznie żadnego sensu
                fabularnego. Kłóci się to również z moimi planami i zarysem
                kontynuacji, który mam w głowie. Kropką nad i w decyzji o
                usunięciu tej ścieżki był fakt, że była ona mocno zabugowana —
                postanowiłem nie marnować czasu na naprawianie czegoś, co
                całkowicie nie pasuje do fabuły MT 2.5.
              </FaqItem>

              <FaqItem question="Dlaczego są nowe ograniczenia na przejścia między rozdziałami?">
                W zwykłym Gothicu I mieliśmy już punkty milowe fabuły, które
                wyznaczały moment przejścia do kolejnego rozdziału — dołączenie
                do obozu, przygotowanie do przyzwania Śniącego, znalezienie
                kamieni itd. Ze względu na to, jak wiele wątków wprowadzają
                Mroczne Tajemnice, postanowiłem po pierwsze lepiej rozłożyć je
                na rozdziały i przy okazji nadać każdemu z nich nieco nowego
                charakteru, a po drugie — wprowadzić wydarzenia Mrocznych
                Tajemnic jako nieodłączny wątek główny, a nie tylko zestaw
                pobocznych questów.
                <br />
                <br />
                Cele były tu dwa. Pierwszy — niezmieniony przy każdej podjętej
                decyzji — to spójność fabularna i budowanie fundamentów pod
                kontynuację. Drugi cel wyłonił się w trakcie prac: wypełnienie
                rozdziałów tak, by w każdym z nich coś się faktycznie działo.
                Powiedzmy sobie szczerze — w zwykłym Gothicu I zdecydowanie
                najwięcej akcji skupiało się w pierwszym rozdziale.
              </FaqItem>

              {/* ═══════════════ RAQ ═══════════════ */}
              <div id="raq" style={{ marginTop: "2rem" }}>
                <h2 className={styles.sectionTitle}>
                  RAQ — rzadko zadawane pytania
                </h2>
              </div>

              <p className={styles.wipNote}>
                Sekcja będzie uzupełniana o kolejne pytania i odpowiedzi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
