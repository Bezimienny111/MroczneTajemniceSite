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

export default function Fanatycy() {
  const sections = [
    { id: "o-obozie", label: "O obozie" },
    { id: "xord", label: "Xord" },
    { id: "kolis", label: "Kolis" },
    { id: "tallin", label: "Tallin" },
    { id: "algier", label: "Algier" },
    { id: "palermo", label: "Palermo" },
    { id: "kora", label: "Kora" },
    { id: "atarius", label: "Atarius" },
  ];

  const { activeId, handleTocClick } = useTocHighlight(sections);

  return (
    <Layout title="Fanatycy" description="Fanatycy w Mrocznych Tajemnicach">
      <div className={styles.pageWrapper}>
        <div className={styles.container}>
          <h1 className={styles.title}>Fanatycy</h1>
          <p className={styles.subtitle}>
            Frakcja Fanatyków w Mrocznych Tajemnicach
          </p>
          <p className={styles.headerQuote}>
            „Moje badania wykazały, że Śniący wcale nas nie uwolni!"
            <span className={styles.headerQuoteSource}>
              — Kolis
              <button
                className={styles.playButton}
                onClick={() =>
                  new Audio("/Sounds/INFO_BAALKOLIS_RING_12_03.WAV").play()
                }
                aria-label="Odtwórz dialog"
                title="Odtwórz dialog"
              >
                ▶
              </button>
            </span>
          </p>
          <div className={styles.contentWithSidebar}>
            <nav className={styles.toc}>
              <h2 className={styles.tocTitle}>Spis treści</h2>
              <ul className={styles.tocList}>
                {sections.map(({ id, label }) => (
                  <li key={id}>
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
              {/* ===== OPIS OBOZU ===== */}
              <div id="o-obozie">
                <h2 className={styles.sectionTitle}>O obozie</h2>
              </div>

              <p>
                Obóz Fanatyków to niewielka, samodzielna społeczność
                funkcjonująca poza trzema głównymi obozami Kolonii Karnej. Są to
                byli członkowie obozu na bagnie, rozczarowani kultem Śniącego.
                Na czele obozu stoi Xord — wojownik, trener i przywódca, który
                twardą ręką zarządza obozem i decyduje o przyjmowaniu nowych
                członków. Duchowym liderem i uczonym grupy jest Kolis, były Baal
                z obozu Bractwa, który prowadzi badania nad tajemniczymi
                Pradawnymi.
              </p>

              <p>
                Obóz boryka się z poważnym problemem zaopatrzenia w żywność.
                Dwaj myśliwi — Tallin i Fao — zaginęli, a zapasy się kurczą.
              </p>

              <Quote source="Xord">
                <p>
                  „Tallin i Fao, nasi dwaj myśliwi, gdzieś zaginęli. Musisz ich
                  odnaleźć, bo kończą nam się zapasy żywności."
                </p>
              </Quote>

              {/* ===== XORD ===== */}
              <CharacterCard
                id="xord"
                name="Xord"
                role="Przywódca obozu, nauczyciel siły"
              >
                <p>
                  Xord to twardy i bezpośredni wojownik, stojący na czele obozu
                  Fanatyków. Jest najsilniejszym członkiem grupy i jednocześnie
                  strażnikiem jej bezpieczeństwa. Nie przyjmuje byle kogo — nowi
                  przybysze muszą udowodnić swoją wartość.
                </p>

                <Quote>
                  <p>
                    „Czemu nie, przyda się nam każdy uczciwy człowiek. Jednak
                    rozumiesz, że nie możemy przyjmować pierwszego lepszego
                    skazańca. Najpierw musisz dowieść swego męstwa, waleczności
                    i odwagi."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== KOLIS ===== */}
              <CharacterCard
                id="kolis"
                name="Kolis (Baal Kolis)"
                role="Duchowy lider obozu, badacz, były Baal"
              >
                <p>
                  Kolis to fascynująca postać — były Baal z Obozu Bractwa, który
                  porzucił kult Śniącego po tym, jak jego badania wskazały, że
                  bóg sekty nie jest żadnym wyzwolicielem.
                </p>

                <Quote>
                  <p>
                    „Jestem Kolis, kiedyś byłem Baalem w obozie sekty. Obecnie
                    prowadzę dość intrygujące studia."
                  </p>
                </Quote>

                <p>
                  Jego fundamentalne odkrycie podważa całą ideologię Bractwa:
                </p>

                <Quote>
                  <p>
                    „Moje badania wykazały, że Śniący wcale nas nie uwolni!
                    Wątpię nawet w jego istnienie."
                  </p>
                </Quote>

                <p>
                  Kolis wyznaje, że jedyną nadzieją są Pradawni — tajemnicza
                  starożytna organizacja:
                </p>

                <Quote>
                  <p>„Jedyną drogą ku wolności, wydają się być Pradawni."</p>
                </Quote>
              </CharacterCard>

              {/* ===== TALLIN ===== */}
              <CharacterCard
                id="tallin"
                name="Tallin"
                role="Myśliwy, dostarczyciel żywności"
              >
                <p>
                  Jest jednym z dwóch myśliwych obozu (obok Fao). Zaginął
                  podczas polowania, co stało się powodem zadania dla bohatera.
                  Znaleziony w drodze do Nowego Obozu, okazuje się typem
                  skromnego i pracowitego człowieka. Zanim bohater pozna go
                  bliżej, Tallin jest powściągliwy:
                </p>

                <Quote>
                  <p>„Jestem zajęty."</p>
                </Quote>

                <p>
                  Gdy bohater przychodzi z wieścią od Xorda, Tallin staje się
                  przyjazny i pomocny — daje 20 sztuk mięsa:
                </p>

                <Quote>
                  <p>„Możesz mu zanieść to, co udało mi się upolować?"</p>
                </Quote>
              </CharacterCard>

              {/* ===== ALGIER ===== */}
              <CharacterCard
                id="algier"
                name="Algier"
                role="Handlarz żywnością, zarządca zapasów"
              >
                <p>
                  Algier to praktyczny i szczery człowiek, odpowiedzialny za
                  rozdział żywności w obozie. Nie ukrywa, że sytuacja
                  aprowizacyjna jest kiepska:
                </p>

                <Quote>
                  <p>
                    „Jestem Algier. Zarządca żywnością, której swoją drogą za
                    wiele nie mamy."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== PALERMO ===== */}
              <CharacterCard
                id="palermo"
                name="Palermo"
                role="Handlarz bronią, towarzysz w walce"
              >
                <p>
                  Palermo to bezpośredni i odważny wojownik, który handluje
                  bronią ukradzioną z Obozu Bractwa. Jest jedyną osobą w obozie,
                  która decyduje się pomóc w walce z patrolami sekty.
                </p>

                <Quote>
                  <p>„Jestem Palermo, handluję bronią."</p>
                </Quote>

                <Quote>
                  <p>
                    „Nawet nie wiesz, jak trudno zwinąć broń z obozu na bagnie."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== KORA ===== */}
              <CharacterCard
                id="kora"
                name="Kora"
                role="Nauczyciel many, pacyfista"
              >
                <p>
                  Kora to spokojny i refleksyjny nowicjusz, który przekazuje
                  innym wiedzę magiczną. Ma niezwykłe, jak na obóz pełen
                  templariuszy, pacyfistyczne podejście do życia.
                </p>

                <Quote>
                  <p>
                    „Przekazuje innym nowicjuszom wiedzę magiczną. (...) Droga
                    do magii stoi otworem dla każdego, który chce zgłębić tę
                    wiedzę."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== ATARIUS ===== */}
              <CharacterCard
                id="atarius"
                name="Atarius"
                role="Mistrz kuszy, elitarny wojownik"
              >
                <p>
                  Atarius to dumny i nieufny wojownik, najlepszy kusznik w
                  obozie (według Xorda), który niechętnie uczy obcych. Ma
                  wymagające podejście do nowych rekrutów i ufa jedynie Xordowi
                  i Kolisowi:
                </p>

                <Quote>
                  <p>
                    „Szkolę tylko członków naszego obozu. (...) Ufam tylko
                    Xordowi i Kolisowi."
                  </p>
                </Quote>

                <p>
                  Aby zgodził się nas czegokolwiek nauczyć, bohater musi
                  odzyskać skradzioną kuszę:
                </p>

                <Quote>
                  <p>
                    „Shrat, ten mały sukinsyn, ukradł moją kuszę i się z nią
                    bezczelnie ulotnił. Znajdź tę mendę i odzyskaj moją kuszę."
                  </p>
                </Quote>
              </CharacterCard>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
