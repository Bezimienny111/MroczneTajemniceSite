import React from "react";
import Layout from "@theme/Layout";
import useTocHighlight from "../../hooks/useTocHighlight";
import styles from "./omt.module.css";

function Quote({ children, source }) {
  return (
    <blockquote className={styles.quote}>
      {children}
      {source && <span className={styles.quoteSource}>— {source}</span>}
    </blockquote>
  );
}

function CharacterCard({ id, name, role, children }) {
  return (
    <div id={id} className={styles.characterCard}>
      <h2 className={styles.characterName}>{name}</h2>
      <p className={styles.characterRole}>{role}</p>
      {children}
    </div>
  );
}

export default function SekretnaKomnata1() {
  const sections = [
    { id: "dostep", label: "Jak uzyskać dostęp" },
    { id: "wymagania", label: "Wymagania", indent: true },
    { id: "statuetka", label: "Statuetka mnogości", indent: true },
    { id: "boss", label: "Finałowy boss", indent: true },
    { id: "random-statue", label: "Co się dzieje po użyciu" },
    { id: "dialog", label: "Dialog z Duchem" },
    { id: "podsumowanie", label: "Podsumowanie kroków" },
  ];

  const { activeId, handleTocClick } = useTocHighlight(sections);

  return (
    <Layout
      title="Sekretny pokój The PoziomkaZ"
      description="Sekretny pokój The PoziomkaZ — ukryty poziom w Mrocznych Tajemnicach"
    >
      <div className={styles.pageWrapper}>
        <div className={styles.container}>
          <h1 className={styles.title}>Sekretny pokój The PoziomkaZ</h1>
          <p className={styles.subtitle}>
            Ukryty poziom dostępny po spełnieniu tajemniczych warunków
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
              {/* ═══════════════ JAK UZYSKAĆ DOSTĘP ═══════════════ */}
              <div id="dostep">
                <h2 className={styles.sectionTitle}>
                  Jak uzyskać dostęp do Sekretnego Poziomu Poziomek
                </h2>
              </div>

              <div id="wymagania">
                <h3>Wymagania</h3>
                <p>
                  Zebrać dokładnie <strong>7 poziomek</strong> — gracz musi mieć
                  w ekwipunku łącznie 7 sztuk owoców Poziomka (warianty A i B
                  sumują się).
                </p>
              </div>

              <div id="statuetka">
                <h3>Statuetka mnogości (RandomStatue)</h3>
                <p>
                  Użyć <strong>Statuetki mnogości</strong> (RandomStatue) — jest
                  to przedmiot z opisem:
                </p>
                <Quote>
                  <p>
                    Nie mam pojęcia co to jest i do czego służy. Może trzeba
                    wcisnąć ten przycisk w kształcie poziomki?
                  </p>
                </Quote>
                <p>
                  Funkcja <code>RandomStatue_use</code> sprawdza liczbę poziomek
                  w ekwipunku.
                </p>
              </div>

              <div id="boss">
                <h3>Pokonanie finałowego bossa (Ur-Shak)</h3>
                <p>
                  Po walce z <strong>Ur-Shakiem</strong>, gdy bohater zostaje
                  uśpiony (<code>ZS_MagicSleep</code>), gra odtwarza filmiki
                  końcowe, a potem sprawdza flagę <code>EAROOOMOPEN</code>.
                  Jeśli jest <strong>True</strong>, zamiast zamknięcia gry (
                  <code>ExitGame</code>), bohater zostaje teleportowany do
                  waypointa <code>"EAROOOMOPEN"</code> — sekretnego poziomu — z
                  ustawionymi na max statystykami:
                </p>
                <ul>
                  <li>400 siły / zręczności</li>
                  <li>1000 HP</li>
                  <li>800 many</li>
                  <li>Level 99</li>
                </ul>
              </div>

              {/* ═══════════════ CO SIĘ DZIEJE PO UŻYCIU ═══════════════ */}
              <div id="random-statue">
                <h2 className={styles.sectionTitle}>
                  Co się dzieje po wejściu na „RandomStatue"
                </h2>

                <h3>Jeśli masz 7 poziomek</h3>
                <p>
                  Na ekranie pojawia się napis: <strong>„Raduj się!"</strong>
                </p>

                <h3>Jeśli nie masz 7 poziomek</h3>
                <p>
                  Figurka losowo zmienia jeden z atrybutów bohatera (HP, HP_max,
                  Mana, Mana_max, Siła lub Zręczność) o losową wartość zależną
                  od rozdziału (<code>Kapitel * Random(0-9)</code>).
                </p>
                <ul>
                  <li>
                    Jeśli atrybut to HP / HP_max / Mana / Mana_max — bonus jest
                    mnożony <strong>×10</strong>.
                  </li>
                  <li>
                    Jest też <strong>1/500</strong> szansa na{" "}
                    <strong>×100</strong> bonus.
                  </li>
                </ul>
                <p>
                  Wyświetla się: <strong>„Coś się zmieniło."</strong>
                </p>
              </div>

              {/* ═══════════════ DIALOG Z DUCHEM ═══════════════ */}
              <div id="dialog">
                <h2 className={styles.sectionTitle}>
                  Dialog z Duchem (NON_3200_PoziomkazDuch)
                </h2>

                <CharacterCard
                  id="duch"
                  name="Duch PoziomkaZ"
                  role="Strażnik sekretnego poziomu"
                >
                  <h3>1. Powitanie (automatyczne)</h3>
                  <Quote>
                    <p>Co kurwa co jest, co tu się stało, gdzie ja ku....</p>
                  </Quote>
                  <Quote source="Duch">
                    <p>
                      Trochę ogłady śmiertelniku, jesteś w miejscu gdzie został
                      stworzony ten cały świat. To tu przed wiekami powstali
                      Pradawni i inni, oraz cała górnicza kolonia...
                    </p>
                  </Quote>
                  <Quote>
                    <p>Co?</p>
                  </Quote>
                  <Quote source="Duch">
                    <p>
                      Milcz ! Nie skończyłem. Tu powstało wszystko, cały świat
                      po którym stępałeś, tu narodziły się bestie z którymi
                      toczyłeś boje i wiele wiele innych. Teraz pytaj o co
                      chcesz.
                    </p>
                  </Quote>

                  <h3>2. „Co to za miejsce?"</h3>
                  <Quote>
                    <p>Ale co to za miejsce?</p>
                  </Quote>
                  <Quote source="Duch">
                    <p>
                      To siedziba zacnej grupy PoziomkaZ, nie są to jej lata
                      światłości, ale powróci silniejsza niż kiedykolwiek,
                      ZOBACZYSZ !
                    </p>
                  </Quote>

                  <h3>3. „Kim jesteś?"</h3>
                  <Quote>
                    <p>Kim jesteś i co tu robisz?</p>
                  </Quote>
                  <Quote source="Duch">
                    <p>Jam jest strażnik tego miejsca.</p>
                  </Quote>
                  <Quote>
                    <p>
                      Z ciebie taki strażnik jak zemnie balerina, patrz, była tu
                      rzeźnia.
                    </p>
                  </Quote>
                  <Quote source="Duch">
                    <p>
                      Poziomki chciały stworzyć coś niesamowitego, udało Im się,
                      lecz dalej tworzyli i tworzyli.
                    </p>
                  </Quote>
                  <Quote source="Duch">
                    <p>
                      Ich dzieła były wielkie, lecz z czasem pokonały ich
                      stworzone przez nich samych, bugi. Lecz powrócą ZOBACZYSZ,
                      POWRÓCĄ.
                    </p>
                  </Quote>
                </CharacterCard>
              </div>

              {/* ═══════════════ PODSUMOWANIE ═══════════════ */}
              <div id="podsumowanie">
                <h2 className={styles.sectionTitle}>Podsumowanie kroków</h2>
                <ol>
                  <li>
                    Zbierz <strong>7 poziomek</strong> (wariant A lub B, liczy
                    się suma).
                  </li>
                  <li>
                    Użyj <strong>Statuetki mnogości</strong>.
                  </li>
                  <li>
                    Pokonaj <strong>Ur-Shaka</strong> — po zakończeniu gry
                    zostaniesz teleportowany na sekretny poziom.
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
