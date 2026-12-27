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

export default function LowcyOrkow() {
  const sections = [
    { id: "o-obozie", label: "O obozie" },
    { id: "valkir", label: "Valkir" },
    { id: "krwiopusz", label: "Krwiopusz" },
    { id: "snow", label: "Snow" },
    { id: "yrpen", label: "Yrpen" },
    { id: "duke-mekhar", label: "Duke Mekhar" },
    { id: "kerth", label: "Kerth" },
    { id: "squirrel", label: "Squirrel (†)" },
    { id: "majewski-show", label: "Majewski Show (†)" },
    { id: "nazgrel", label: "Nazgrel" },
    { id: "vegolas", label: "Vegolas" },
    { id: "rangorn", label: "Rangorn" },
    { id: "traffix", label: "Traffix" },
    { id: "hierarchia", label: "Hierarchia grupy" },
  ];

  const { activeId, handleTocClick } = useTocHighlight(sections);

  return (
    <Layout
      title="Łowcy Orków"
      description="Obóz Łowców Orków w Mrocznych Tajemnicach"
    >
      <div className={styles.pageWrapper}>
        <div className={styles.container}>
          <h1 className={styles.title}>Łowcy Orków</h1>
          <p className={styles.subtitle}>
            Obóz Łowców Orków w Mrocznych Tajemnicach
          </p>
          <p className={styles.headerQuote}>
            „Dobry ork, to martwy ork, a piwo zawsze musi być schłodzone."
            <span className={styles.headerQuoteSource}>
              — Valkir
              <button
                className={styles.playButton}
                onClick={() =>
                  new Audio("/Sounds/INFO_VALKIR_INTRODUCE_13_18.WAV").play()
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
              <div id="o-obozie">
                <h2 className={styles.sectionTitle}>O obozie</h2>
              </div>

              <p>
                Obóz Łowców Orków to niewielki przyczółek założony w samym sercu
                terytorium orków w Kolonii Karnej. Jest to grupa skazańców,
                którzy zamiast dołączyć do jednego z trzech głównych obozów,
                wybrali (lub zostali skierowani) na drogę eksterminacji orkowego
                zagrożenia. Krwiopusz przy pierwszym spotkaniu:
              </p>

              <Quote source="Krwiopusz">
                <p>
                  „Witaj w obozie Łowców Orków lub jak nazywa nas Valkir, bandą
                  Straceńców."
                </p>
              </Quote>

              <Quote source="Krwiopusz">
                <p>
                  „Nasz szef twierdzi, że nawet Beliar już o nas zapomniał."
                </p>
              </Quote>

              <p>
                Obóz otoczony jest drewnianą palisadą i znajduje się w
                bezpośrednim sąsiedztwie orkowych szlaków. Codzienność łowców to
                nieustanna walka o przetrwanie — ataki orków są regularnym
                zjawiskiem, a w miarę upływu czasu ich intensywność narasta.
                Pojawiają się również nowe, znacznie groźniejsze odmiany —
                elitarni orkowie.
              </p>

              <p>Valkir, przywódca grupy, tak opisuje cel Łowców:</p>

              <Quote source="Valkir">
                <p>
                  „Jak widzisz, zajmujemy się głównie eksterminacją orków i
                  innego plugastwa."
                </p>
              </Quote>

              <p>
                Jednak prawdziwe motywacje poszczególnych członków są znacznie
                bardziej złożone. Jak sam Valkir przyznaje:
              </p>

              <Quote source="Valkir">
                <p>
                  „Nikt z Łowców Orków nie zabija orków w imię wyższej sprawy."
                </p>
                <p>
                  „Po drugie, dzięki temu kilku naprawdę niebezpiecznych typków
                  w Kolonii ma zajęcie i nie morduje innych więźniów, o gwałtach
                  nawet nie wspominając. To się nazywa dobrze ukierunkowana
                  kontrola agresji."
                </p>
              </Quote>

              {/* ===== VALKIR ===== */}
              <CharacterCard
                id="valkir"
                name="Valkir"
                role="Przywódca Łowców Orków — Dowódca i strateg obozu"
              >
                <p>
                  Valkir to charyzmatyczny, sarkastyczny i bezwzględny lider,
                  który zdaje sobie sprawę z beznadziejności swojej sytuacji,
                  ale odmawia poddania się. Jego styl przywództwa opiera się na
                  brutalnej szczerości i cynicznym humorze.
                </p>
                <Quote>
                  <p>
                    „Kimś, kto może wsadzić ci miecz w brzuch jak będziesz
                    marnował mój czas."
                  </p>
                </Quote>
                <Quote>
                  <p>
                    „Nazywam się Valkir i niestety, to ja dowodzę tą zakazaną
                    bandą."
                  </p>
                </Quote>
                <p>
                  O swoich ludziach mówi z pozorną obojętnością, która maskuje
                  głęboką troskę. Doskonale zna mocne i słabe strony każdego z
                  członków grupy. Dostrzega w orkach coś więcej niż zwykłe
                  bestie:
                </p>
                <Quote>
                  <p>
                    „Wiesz chłopcze co wyczuwam w tych wszystkich orkach?
                    Strach. Paniczny, dziki strach. Oni boją się czegoś bardziej
                    niż śmierci."
                  </p>
                </Quote>
                <Quote>
                  <p>
                    „W tej cholernej Dolinie czają się siły dużo mroczniejsze i
                    wredniejsze niż banda włochatych obdartusów."
                  </p>
                </Quote>
                <p>
                  Za co trafił do Kolonii — nie wiadomo. Posiada wiedzę o
                  generale orków na kontynencie — niejakim Kanie, co sugeruje,
                  że jego przeszłość jest znacznie bardziej skomplikowana, niż
                  daje po sobie poznać. Ci, którzy zdobędą jego szacunek —
                  odkryją w nim lojalnego sojusznika zdolnego do wielkich
                  poświęceń.
                </p>
                <p>Jego motto:</p>
                <Quote>
                  <p>
                    „Dobry ork, to martwy ork, a piwo zawsze musi być
                    schłodzone."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== KRWIOPUSZ ===== */}
              <CharacterCard
                id="krwiopusz"
                name="Krwiopusz"
                role="Strażnik Palisady — Wojownik pierwszej linii"
              >
                <p>
                  Krwiopusz to prawdopodobnie najgroźniejszy członek obozu pod
                  względem siły fizycznej. Trafił do Kolonii za zabicie gołymi
                  rękami ośmiu uzbrojonych strażników miejskich:
                </p>
                <Quote source="Valkir">
                  <p>
                    „Weźmy takiego Krwiopusza. Trafił do Kolonii, bo zabił
                    gołymi rękami ośmiu uzbrojonych strażników miejskich."
                  </p>
                </Quote>
                <p>
                  Przy pierwszym spotkaniu sprawia wrażenie nieprzewidywalnego i
                  niebezpiecznego — mrucząc o smaku ciepłej krwi i patrząc na
                  rozmówcę „jak na obiad":
                </p>
                <Quote>
                  <p>
                    „Miło by było znowu poczuć smak ciepłej krwi spływającej po
                    brodzie..."
                  </p>
                </Quote>
                <p>
                  Pod tą makabryczną fasadą kryje się jednak lojalny żołnierz,
                  który pilnuje wejścia do obozu z żelazną dyscypliną.
                </p>
              </CharacterCard>

              {/* ===== SNOW ===== */}
              <CharacterCard
                id="snow"
                name="Snow"
                role="Były Czarny Mag — Mag obozowy, badacz kultury orków, kolekcjoner orkowego oręża"
              >
                <p>
                  Snow to jedyny mag w obozie — niegdyś Czarny Mag służący
                  Beliarowi. Jego historia jest fascynująca i tragiczna zarazem:
                </p>
                <Quote>
                  <p>
                    „Byłem Czarnym Magiem w ostatniej świątyni Beliara na
                    kontynencie. Jeden z Arcymagów wysłał mnie z pewną misją do
                    Myrtany. Niestety, misja okazała się zwykłą pułapką."
                  </p>
                </Quote>
                <p>
                  Arcymag zawarł pakt ze szpiclem na dworze Rhobara, który
                  potrzebował organów Czarnego Maga do odczynników, a potem
                  chciał złożyć Snowa w ofierze na ołtarzu Innosa. Snow uciekł,
                  ale został złapany przez Paladynów. Wielki Arcymag Kręgu Ognia
                  w Myrtanie dał mu wybór: śmierć albo dołączenie do Łowców
                  Orków:
                </p>
                <Quote>
                  <p>
                    „Wielki Arcymag Kręgu Ognia w Myrtanie dał mi wybór: śmierć
                    albo przyłączenie się do Łowców Orków w Kolonii Karnej. No
                    cóż, wybór nie był trudny..."
                  </p>
                </Quote>
                <p>
                  Jest wredny, arogancki i nie szczędzi wyzwisk, ale posiada
                  unikalną wiedzę o kulturze orków — potrafi odczytywać ich
                  inskrypcje i rozumie ich język. Skupuje orkowy oręż za rudę,
                  twierdząc, że kolekcjonuje „wszystko, co nosi znamię Beliara".
                </p>
              </CharacterCard>

              {/* ===== YRPEN ===== */}
              <CharacterCard
                id="yrpen"
                name="Yrpen"
                role="Zabójca i Wieczny Uciekinier — Zwiadowca, hazardzista, najbardziej krnąbrny łowca"
              >
                <p>
                  Yrpen to były skrytobójca, który trafił do Kolonii za próbę
                  zamachu na samego króla Rhobara:
                </p>
                <Quote source="Valkir">
                  <p>
                    „Yrpen znowu był zabójcą, którego złapali, kiedy próbował
                    sprzątnąć samego Rhobara."
                  </p>
                </Quote>
                <p>
                  Jest ponury, cyniczny i bez przerwy planuje ucieczkę z obozu,
                  choć Valkir za każdym razem go powstrzymuje:
                </p>
                <Quote>
                  <p>
                    „Ano mam już dość tego cholernego obozu, tych cholernych
                    orków i tego cholernego Valkira."
                  </p>
                </Quote>
                <Quote>
                  <p>
                    „Gówno prawda. Jestem tu, bo nie miałem innego wyjścia.
                    Miałem pecha i tyle. A teraz staram się przeżyć."
                  </p>
                </Quote>
                <p>
                  Mimo wszystko posiada „pewien skrzywiony honor" — według
                  Valkira, „zawsze dotrzymuje danego słowa", co przywódca
                  regularnie wykorzystuje.
                </p>
                <Quote source="Valkir">
                  <p>
                    „Mimo to, że jest wiecznym uciekinierem, to posiada pewien
                    skrzywiony honor. Zawsze dotrzymuje danego słowa. To pewna
                    skaza w jego charakterze, którą dość często wykorzystuję."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== DUKE MEKHAR ===== */}
              <CharacterCard
                id="duke-mekhar"
                name="Duke Mekhar"
                role="Szaleniec w Cieniu Orków — Wojownik, wizjoner"
              >
                <p>
                  Duke Mekhar to postać balansująca na granicy szaleństwa i
                  proroctwa. Przy pierwszym spotkaniu zachowuje się jak paranoik
                  — widzący orków wszędzie, nawet w cieniach:
                </p>
                <Quote>
                  <p>
                    „Oni są wszędzie... Czuję jak wbijają te swoje świdrujące
                    oczka w moje plecy..."
                  </p>
                </Quote>
                <p>
                  Mimo pozorów obłędu, w jego słowach kryje się niezwykła
                  mądrość i przenikliwość:
                </p>
                <Quote>
                  <p>
                    „Nie głupcze! Strach! Oni wykorzystują nasz strach! Bawią
                    się nim, igrają jak soplem lodu. A kiedy mają dosyć, bach i
                    rozbijają sopel o skałę. Odpryski lodu, to czym jesteśmy..."
                  </p>
                </Quote>
                <p>
                  Valkir wspomina o nim, że Duke poluje na orków, żeby
                  „przetrwać i nie oszaleć. Bo czasami strach trzeba zwalczać
                  innym strachem." Pod koniec rozmowy wypowiada słowa brzmiące
                  jak proroctwo:
                </p>
                <Quote>
                  <p>
                    „Nadejdzie zmierzch ery orków. Już wkrótce znajdzie się
                    śmiałek... Bohater, o którym legendy przetrwają pośród
                    gwiazd... Bohater, który stanie się śmiertelnym bogiem..."
                  </p>
                </Quote>
                <Quote>
                  <p>
                    „Strzeż się przyjaciół i ognia. Ogień wszystko spopieli,
                    nawet twoją wiarę..."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== KERTH ===== */}
              <CharacterCard
                id="kerth"
                name="Kerth"
                role="Niezłomny Strażnik — Fechmistrz, trener walki jednoręcznym orężem"
              >
                <p>
                  Jest łowcą, który nigdy nie opuszcza swojego posterunku.
                  Człowiek prosty, o żelaznej woli:
                </p>
                <Quote>
                  <p>
                    „Wsłuchaj się w szum wiatru... Orkowie ostrzą topory,
                    niedługo po nas przyjdą. Ale będziemy na nich czekać."
                  </p>
                </Quote>
                <Quote>
                  <p>„Nigdy nie opuszczę mojego posterunku!"</p>
                </Quote>
                <Quote>
                  <p>„Nigdy nie złożę broni! Śmierć bugom i Orkom!"</p>
                </Quote>
                <p>
                  Kerth jest doświadczonym szermierzem i szkoli chętnych w walce
                  jednoręcznym orężem — ale tylko tych, którzy udowodnią swoją
                  wartość zabijając co najmniej dziesięciu orków. Jego szkolenie
                  jest za darmo, co stanowi rzadkość w Kolonii Karnej.
                </p>
              </CharacterCard>

              {/* ===== SQUIRREL ===== */}
              <CharacterCard
                id="squirrel"
                name="Squirrel"
                role="Łowca (†) — Wojownik, łowca orków"
              >
                <p>
                  Squirrel jest jednym z dwóch łowców, którzy zginęli. Jego
                  ciało spoczywa na szlaku oznaczonym „ORC_ATTACK_GO1". Nie
                  posiadał dialogów — był jednym z „szarej masy" łowców,
                  walczących dla rudy i przetrwania. Wyposażony jedynie w miecz
                  i ser, poległ podczas jednego z licznych starć z orkami.
                </p>
              </CharacterCard>

              {/* ===== MAJEWSKI SHOW ===== */}
              <CharacterCard
                id="majewski-show"
                name="Majewski Show"
                role="Łowca (†) — Wojownik, łowca orków"
              >
                <p>
                  Majewski Show — drugi z poległych łowców. Jego ciało znajduje
                  się w lokacji „DEAD_ORCH1" — sam waypoint mówi za siebie.
                  Podobnie jak Squirrel, nie posiadał linii dialogowych — był
                  kolejnym z nienazwanych heroicznie wojowników, których pełno w
                  obozie. Nosił amulet Łowców Orków i miał przy sobie zapas
                  bryłek rudy.
                </p>
                <p>
                  Obaj polegli łowcy stanowią ponure przypomnienie słów Valkira:
                </p>
                <Quote source="Valkir">
                  <p>
                    „Akurat zbroi mamy pod dostatkiem, bo nie chowamy w nich
                    zabitych."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== NAZGREL ===== */}
              <CharacterCard
                id="nazgrel"
                name="Nazgrel"
                role="Łowca — Strażnik palisady, specjalista od kuszy i dwuręcznego oręża"
              >
                <p>
                  Nazgrel to łowca strzegący jednego z posterunków palisady.
                  Uzbrojony w dwuręczny topór i ciężką kuszę. Podczas szturmu na
                  miasto orków, zajmuje pozycję strażnika.
                </p>
              </CharacterCard>

              {/* ===== VEGOLAS ===== */}
              <CharacterCard
                id="vegolas"
                name="Vegolas"
                role="Łowca — Strażnik palisady, specjalista od dwuręcznego oręża"
              >
                <p>
                  Vegolas to drugi z silnych strażników palisady. Uzbrojony w
                  dwuręczny miecz z magicznej rudy i ciężką kuszę. Potrafi być
                  nieprzyjemny:
                </p>
                <Quote>
                  <p>
                    „Jak masz choć krztynę rozumu w głowie, to lepiej stąd
                    uciekaj."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== RANGORN ===== */}
              <CharacterCard
                id="rangorn"
                name="Rangorn"
                role="Łowca — Strażnik palisady, łucznik"
              >
                <p>
                  Rangorn to łowca strzegący posterunku. Uzbrojony w miecz
                  jednoręczny, łuk wojenny i zapas 800 strzał, jest jednym z
                  najbardziej wszechstronnych bojowników. Podobnie jak Vegolas,
                  nie oszczędza słów:
                </p>
                <Quote>
                  <p>
                    „Jak masz choć krztynę rozumu w głowie, to lepiej stąd
                    uciekaj."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== TRAFFIX ===== */}
              <CharacterCard
                id="traffix"
                name="Traffix"
                role="Tchórzliwy Strażnik z Misiem — Były strażnik Starego Obozu, przybłęda"
              >
                <p>
                  Traffix to jedna z najbardziej żałosnych i jednocześnie
                  najbardziej bezpretensjonalnych postaci w Kolonii Karnej. Ten
                  otyły, łysy mężczyzna w zbroi Łowców Orków jest absolutnym
                  przeciwieństwem twardych wojowników otaczających go w obozie.
                  Przy pierwszym spotkaniu ujawnia pełnię swojej natury:
                </p>
                <Quote>
                  <p>„Jestem... Nie pamiętam jak się nazywam..."</p>
                </Quote>
                <Quote>
                  <p>„Orkowie, Oni... Oni ciągle przychodzą... Pomóż mi..."</p>
                </Quote>
                <Quote>
                  <p>
                    „Zaatakowali nas orkowie. Oni ciągle atakują... Mam już tego
                    dość, ja chcę do mamy!"
                  </p>
                </Quote>
                <p>
                  Traffix pochodzi ze Starego Obozu, gdzie był strażnikiem —
                  choć trudno sobie wyobrazić gorszego kandydata na to
                  stanowisko. Wplątany jest w sprawę długu wobec Siekacza — jest
                  mu winien 500 bryłek rudy, których oczywiście nie ma. Na wieść
                  o wysłanniku Siekacza, reaguje czystą paniką i błaganiem o
                  litość.
                </p>
                <p>
                  Jego najcenniejszym (i jedynym prawdziwym) skarbem jest
                  pluszowy miś — „misio", którego dostał od mamy. Ten tajemniczy
                  miś, obwiązany rzemykami, jest według Traffixa jego „jedynym
                  przyjacielem", który „już nieraz uratował mu życie":
                </p>
                <Quote>
                  <p>
                    „Nic z tego! To najcenniejsza rzecz jaką mam. To mój jedyny
                    przyjaciel, dostałem go od mamusi!"
                  </p>
                </Quote>
                <p>
                  Traffix to żywy dowód na to, że w Kolonii Karnej przetrwanie
                  nie zawsze wymaga odwagi — czasem wystarczy odpowiednio mocno
                  przytulić misia i biegać szybciej, niż orkowie.
                </p>
              </CharacterCard>

              {/* ===== HIERARCHIA ===== */}
              <div id="hierarchia">
                <h2 className={styles.sectionTitle}>
                  Hierarchia i dynamika grupy
                </h2>
              </div>
              <ul>
                <li>
                  <strong>Dowódca:</strong> Valkir — strateg, dyplomata,
                  przywódca
                </li>
                <li>
                  <strong>Prawa ręka:</strong> Snow — mag, znawca orków, jedyny
                  zdolny do operacji magicznych
                </li>
                <li>
                  <strong>Strażnik wejścia:</strong> Krwiopusz — strażnik
                  wejścia do obozu
                </li>
                <li>
                  <strong>Łowcy / Strażnicy palisady:</strong> Kerth, Nazgrel,
                  Vegolas, Rangorn, Squirrel (†), Majewski Show (†)
                </li>
                <li>
                  <strong>Problematyczny członek:</strong> Yrpen — cenny z racji
                  umiejętności, ale wieczny uciekinier
                </li>
                <li>
                  <strong>Wizjoner:</strong> Duke Mekhar — balansuje na granicy
                  szaleństwa, ale utrzymuje morale
                </li>
              </ul>
              <p>
                Obóz funkcjonuje na zasadzie desperackiej solidarności — nikt tu
                nie jest z własnej woli, ale każdy rozumie, że razem mają
                większe szanse na przetrwanie. Łowcy mają też swoje rytuały:
                ucieczki Yrpena, handel orkowym orężem ze Snowem, szkolenie z
                Kerthem. To nie jest miejsce dla słabych — ale ci, którzy tu
                przetrwają, stają się jednymi z najgroźniejszych wojowników w
                całej Kolonii Karnej.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
