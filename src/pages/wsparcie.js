import Layout from "@theme/Layout";
import styles from "./wsparcie.module.css";

const supporters = [
  // { name: "NickWspierającego" },
];

function SupportPage() {
  return (
    <Layout
      title="Wsparcie"
      description="Wesprzyj działalność Bezimienny111 — rozwój strony i modyfikacji Mroczne Tajemnice poprzez dobrowolne wpłaty na Tipply."
    >
      <div className={styles.pageWrapper}>
        <div className={styles.container}>
          <h1 className={styles.title}>Wsparcie</h1>
          <p className={styles.subtitle}>
            Jeśli chcesz wesprzeć działalność Bezimienny111 — tu dowiesz się jak
          </p>

          <div className={styles.content}>
            {/* Sekcja informacyjna */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.icon}>🛡️</span> Projekt niekomercyjny
              </h2>
              <p>
                Zarówno modyfikacja <strong>Mroczne Tajemnice 2.5</strong>,
                przyszłe modyfikacje, jak i ta strona internetowa są projektami
                w pełni <strong>niekomercyjnymi</strong>. Bezimienny111 tworzy
                je z pasji do gry Gothic i jej społeczności. Cała praca włożona
                w rozwój moda i strony jest wykonywana w wolnym czasie.
              </p>
            </section>

            <div className={styles.divider} />

            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.icon}>💛</span> Dobrowolne wpłaty przez
                Tipply
              </h2>
              <p>
                Jeśli chcesz wesprzeć działalność Bezimienny111, możesz to
                zrobić poprzez dobrowolną wpłatę na jego profil{" "}
                <a
                  href="https://tipply.pl/u/Bezimienny111"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.tipplyLink}
                >
                  Bezimienny111 na Tipply
                </a>
                . Każda, nawet najmniejsza kwota jest mile widziana i motywuje
                do dalszej pracy.
              </p>

              <div className={styles.tipplyBox}>
                <a
                  href="https://tipply.pl/u/Bezimienny111"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.tipplyButton}
                >
                  Wesprzyj na Tipply
                </a>
              </div>

              <div className={styles.noteBox}>
                <strong>Podpowiedź:</strong> Przy dokonywaniu wpłaty na Tipply w
                polu celu wybierz opcję <strong>„Utrzymanie strony www"</strong>
                , aby wpłata została prawidłowo przypisana.
              </div>

              <div className={styles.noteBox}>
                <strong>Ważne:</strong> Wpłaty są całkowicie dobrowolne i nie
                stanowią zakupu żadnej usługi ani produktu. Nie zobowiązują one
                do żadnych świadczeń. Wsparcie jest traktowane jako gest dobrej
                woli od społeczności.
              </div>
            </section>

            <div className={styles.divider} />

            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.icon}>📜</span> Na co przeznaczane są
                wpłaty?
              </h2>
              <p>
                Ewentualne środki z dobrowolnych wpłat mogą być przeznaczone na:
              </p>
              <ul className={styles.purposeList}>
                <li>Utrzymanie domeny i infrastruktury strony</li>
                <li>
                  Pokrycie kosztów narzędzi wykorzystywanych przy projekcie
                </li>
              </ul>
            </section>

            <div className={styles.divider} />

            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.icon}>⭐</span> Podziękowania dla
                wspierających
              </h2>
              <p>
                Każdy wspierający zostanie wymieniony na tej stronie jako wyraz
                wdzięczności. Na liście pojawi się{" "}
                <strong>nick podany przy dokonywaniu wpłaty</strong> na Tipply.
              </p>
              <div className={styles.noteBox}>
                <strong>Zastrzeżenie:</strong> Bezimienny111 zastrzega sobie
                prawo do pominięcia nicku, który zawiera treści wulgarne,
                obraźliwe, niecenzuralne lub w inny sposób nieodpowiednie.
              </div>

              {supporters.length > 0 ? (
                <div className={styles.supportersGrid}>
                  {supporters.map((s, i) => (
                    <div key={i} className={styles.supporterCard}>
                      <span className={styles.supporterName}>{s.name}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={styles.emptyState}>
                  <p>Bądź pierwszą osobą na liście wspierających!</p>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default SupportPage;
