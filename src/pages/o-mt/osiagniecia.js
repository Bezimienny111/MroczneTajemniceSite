import React from "react";
import Layout from "@theme/Layout";
import styles from "./omt.module.css";

export default function Osiagniecia() {
  return (
    <Layout
      title="Osiągnięcia"
      description="System osiągnięć w Mrocznych Tajemnicach 2.5"
    >
      <div className={styles.pageWrapper}>
        <div className={styles.container}>
          <h1 className={styles.title}>Osiągnięcia</h1>
          <p className={styles.subtitle}>
            W grze dostępne są 4 osiągnięcia. Po zdobyciu wszystkich gracz
            automatycznie otrzymuje nagrodę.
          </p>
          <div className={styles.content}>
            {/* ═══════════════ OSIĄGNIĘCIE 1 ═══════════════ */}
            <div className={styles.characterCard}>
              <h2 className={styles.characterName}>1. Wrzodo-bójca!</h2>
              <p>
                <strong>Wymaganie:</strong> Zaatakuj Wrzoda specjalną bronią —
                misiaczkiem Traffixa (<code>misio_Traffixa</code>). Tylko ta
                broń go zabije (zadaje 100 000 obrażeń i zdejmuje
                nieśmiertelność).
              </p>
            </div>

            {/* ═══════════════ OSIĄGNIĘCIE 2 ═══════════════ */}
            <div className={styles.characterCard}>
              <h2 className={styles.characterName}>2. Strażnicy! Assemble!</h2>
              <p>
                <strong>Wymaganie:</strong> Pomóż Kirze — doprowadź do tego, by
                zarówno Malt jak i Mathev do niej dotarli, a następnie
                porozmawiaj z nią.
              </p>
            </div>

            {/* ═══════════════ OSIĄGNIĘCIE 3 ═══════════════ */}
            <div className={styles.characterCard}>
              <h2 className={styles.characterName}>
                3. Nie ma leśnego bóstwa!
              </h2>
              <p>
                <strong>Wymaganie:</strong> Ulecz Baal Netbeka — musisz najpierw
                porozmawiać z nim o pomocy, dowiedzieć się o recepturze z Korony
                Bohatera od alchemika, pomóc uwarzyć lekarstwo, a na koniec je
                podać. Netbek odzyska zmysły i wyjawi swoją historię.
              </p>
            </div>

            {/* ═══════════════ OSIĄGNIĘCIE 4 ═══════════════ */}
            <div className={styles.characterCard}>
              <h2 className={styles.characterName}>
                4. Nie po to ją chowałem!
              </h2>
              <p>
                <strong>Wymaganie:</strong> Znajdź ukrytą sakiewkę Diego na
                placu wymian i pokaż ją Diego. Sakiewka pojawia się w waypoincie{" "}
                <code>WP_INTRO_WI15</code> po rozmowie w rozdziale 4 (quest
                „Czwórka przyjaciół").
              </p>
            </div>

            {/* ═══════════════ NAGRODA ═══════════════ */}
            <h2 className={styles.sectionTitle}>
              Nagroda za skompletowanie wszystkich 4 osiągnięć
            </h2>
            <p>
              Gracz automatycznie otrzymuje przedmiot – najlepszy hełm w grze –{" "}
              <strong>Sombrero</strong>. Statystyki:
            </p>
            <ul>
              <li>
                <strong>Ostrza:</strong> 15
              </li>
              <li>
                <strong>Punkt:</strong> 15
              </li>
              <li>
                <strong>Ogień:</strong> 25
              </li>
              <li>
                <strong>Magia:</strong> 50
              </li>
            </ul>
            <p>
              Na ekranie pojawia się komunikat:{" "}
              <em>„Otrzymałeś nagrodę za wszystkie osiągnięcia! Brawo!"</em>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
