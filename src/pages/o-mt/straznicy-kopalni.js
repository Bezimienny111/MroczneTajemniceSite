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

export default function StraznicyKopalni() {
  const sections = [
    { id: "o-obozie", label: "O obozie" },
    { id: "kazzmir", label: "Kazzmir" },
    { id: "melkor", label: "Melkor" },
    { id: "wyzysk", label: "Wyzysk" },
    { id: "gardhar", label: "Gardhar" },
    { id: "siekacz", label: "Siekacz" },
    { id: "gorth", label: "Gorth" },
    { id: "morghar", label: "Morghar" },
    { id: "komar", label: "Komar" },
    { id: "sand", label: "Sand" },
    { id: "corin", label: "Corin (Palacz)" },
    { id: "orlan", label: "Orlan" },
    { id: "muzyk", label: "Muzyk" },
    { id: "gruby-butch", label: "Gruby Butch" },
    { id: "bard", label: "Bard" },
    { id: "straznik-zbrojowni", label: "Strażnik Zbrojowni" },
    { id: "carlos", label: "Carlos" },
    { id: "geralt", label: "Geralt" },
    { id: "horg", label: "Horg" },
    { id: "verdon", label: "Verdon" },
    { id: "makiu", label: "Makiu" },
    { id: "eris", label: "Eris" },
    { id: "roverd", label: "Roverd" },
    { id: "miguel", label: "Miguel" },
    { id: "wislav", label: "Wislav" },
    { id: "makaj", label: "Makaj" },
    { id: "kopacze", label: "Kopacze" },
    { id: "seziel", label: "Seziel", indent: true },
    { id: "marcel", label: "Marcel", indent: true },
    { id: "mark", label: "Mark", indent: true },
    { id: "ben", label: "Ben", indent: true },
    { id: "rendi", label: "Rendi", indent: true },
    { id: "dorm", label: "Dorm", indent: true },
    { id: "kopacze-kryjowka", label: "Kopacze z kryjówki", indent: true },
    { id: "tizgar", label: "Tizgar", indent: true },
    { id: "boris", label: "Boris", indent: true },
    { id: "uciekinierzy", label: "Uciekinierzy z kopalni" },
    { id: "sanches", label: "Sanches", indent: true },
    { id: "martinez", label: "Martinez", indent: true },
    { id: "popo", label: "Popo", indent: true },
  ];

  const { activeId, handleTocClick } = useTocHighlight(sections);

  return (
    <Layout
      title="Obóz Strażników Kopalni"
      description="Obóz przed kopalnią Starego Obozu w Mrocznych Tajemnicach"
    >
      <div className={styles.pageWrapper}>
        <div className={styles.container}>
          <h1 className={styles.title}>Obóz Strażników Kopalni</h1>
          <p className={styles.subtitle}>
            Obóz przed kopalnią Starego Obozu w Mrocznych Tajemnicach
          </p>
          <p className={styles.headerQuote}>
            „No i kolejne mordobicie szlag trafił. Ech, nie ma sprawiedliwości
            na tym świecie..."
            <span className={styles.headerQuoteSource}>
              — Morghar
              <button
                className={styles.playButton}
                onClick={() =>
                  new Audio("/Sounds/DIA_KAMIL_SIEMA_TAK_04.WAV").play()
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
              {/* ===== OPIS OBOZU ===== */}
              <div id="o-obozie">
                <h2 className={styles.sectionTitle}>O obozie</h2>
              </div>

              <p>
                Obóz Strażników Kopalni to niewielka, ale dobrze zorganizowana
                osada położona przy wejściu do kopalni rudy — jednego z
                kluczowych źródeł surowców w Górniczej Dolinie. Obóz pełni
                funkcję garnizonu chroniącego kopalnię i kontrolującego przepływ
                rudy, formalnie podlegając Staremu Obozowi i magnatom rudy.
              </p>

              <p>
                Na czele obozu stoi Kazzmir, doświadczony, lecz starzejący się
                wojownik, który sam przyznaje, że jego władza ma swoje
                ograniczenia:
              </p>

              <Quote source="Kazzmir">
                <p>
                  „Ja nazywam się Kazzmir. Jestem szefem obozu, a kopalnią
                  zarządza Ian."
                </p>
              </Quote>

              <p>
                Garnizon liczy kilkunastu strażników i pełni podwójną rolę — z
                jednej strony dba o bezpieczeństwo kopalni i szlaków
                konwojowych, z drugiej utrzymuje porządek wśród Kopaczy i
                przybyszów.
              </p>

              <p>
                Struktura władzy jest jednak daleka od przejrzystej. Choć
                Kazzmir nosi tytuł szefa, prawdziwą siłą w obozie jest Melkor —
                bezwzględny i przebiegły strażnik, który kontroluje obóz
                zakulisowo. Wyzysk, szef ochrony, nie kryje frustracji:
              </p>

              <Quote source="Wyzysk">
                <p>
                  „Kazzmir jest szefem, ale... to Melkor ma tu prawdziwą
                  władzę."
                </p>
              </Quote>

              <Quote source="Wyzysk">
                <p>
                  „Wszyscy go się boją. Kazzmir jest jedynym, który próbuje się
                  mu stawiać, ale nawet on wie, że nie ma szans."
                </p>
              </Quote>

              <p>
                Życie w obozie nie jest łatwe — zagrożenia czyhają zarówno ze
                strony bestii (pełzaczy, olbrzymich gadów), bandytów
                napadających na konwoje, jak i wewnętrznych konfliktów. Brak
                dobrego kucharza, napięcia polityczne i ciemne sekrety skrywane
                przez niektórych mieszkańców tworzą atmosferę, w której zaufanie
                jest towarem deficytowym.
              </p>

              {/* ===== KAZZMIR ===== */}
              <CharacterCard id="kazzmir" name="Kazzmir" role="Szef Obozu">
                <p>
                  Kazzmir to doświadczony, stary wojownik, który próbuje
                  utrzymać porządek w obozie, choć jego autorytet jest
                  podkopywany od wewnątrz. Przy pierwszym spotkaniu sprawia
                  wrażenie człowieka pragmatycznego i bezpośredniego —
                  przedstawia się jako szef i od razu informuje o podziale
                  obowiązków:
                </p>

                <Quote>
                  <p>
                    „Ja nazywam się Kazzmir. Jestem szefem obozu, a kopalnią
                    zarządza Ian."
                  </p>
                </Quote>

                <p>
                  Pod tą fasadą pewności siebie kryje się człowiek świadomy
                  swoich ograniczeń. Pytany o to, dlaczego sam nie poradzi sobie
                  z problemem pełzaczy w kopalni, odpowiada wymijająco — co
                  sugeruje, że nie ma wystarczającej kontroli nad własnymi
                  ludźmi, by zorganizować akcję.
                </p>

                <p>
                  Kazzmir jest lojalny wobec swoich ludzi i potrafi być
                  sprawiedliwy. Ci, którzy zdobędą jego zaufanie i pomogą
                  odsłonić prawdziwą dynamikę władzy w obozie, mogą odkryć, że
                  los Kazzmira i całego garnizonu jest ściśle spleciony z
                  ciemnymi machinacjami toczącymi się za jego plecami.
                </p>
              </CharacterCard>

              {/* ===== MELKOR ===== */}
              <CharacterCard
                id="melkor"
                name="Melkor"
                role="Prawa Ręka / De Facto Przywódca"
              >
                <p>
                  Melkor to najpotężniejszy i najbardziej niebezpieczny
                  mieszkaniec obozu. Oficjalnie „prawa ręka" Kazzmira, w
                  rzeczywistości — władca obozu z cienia. Już przy pierwszym
                  spotkaniu daje się poznać jako człowiek, który kontroluje
                  dostęp do obozu i nie boi się zastraszania:
                </p>

                <Quote>
                  <p>„A niby kim jesteś?"</p>
                </Quote>

                <p>
                  Zapytany o swoją rolę, niemal wymyka mu się prawda — zaczyna
                  mówić „jestem szefem...", po czym koryguje na „prawą ręką
                  Kazzmira":
                </p>

                <Quote>
                  <p>„Jestem... prawą ręką Kazzmira."</p>
                </Quote>

                <p>
                  Melkor jest bezwzględny i z premedytacją ogranicza kontakty
                  obozu ze Starym Obozem, otwarcie grożąc bohaterowi po rozmowie
                  z Kazzimirem. Uzasadnia przemoc wobec Kopaczy z chłodną
                  logiką:
                </p>

                <Quote>
                  <p>
                    „Kopacze to robactwo. Im szybciej to zrozumiesz, tym lepiej
                    dla ciebie."
                  </p>
                </Quote>

                <p>
                  Ci, którzy odważą się zbadać tajemnice Melkora, odkryją
                  znacznie mroczniejszą prawdę o jego działalności — prawdę,
                  która może wstrząsnąć całym obozem.
                </p>
              </CharacterCard>

              {/* ===== WYZYSK ===== */}
              <CharacterCard id="wyzysk" name="Wyzysk" role="Szef Ochrony">
                <p>
                  Wyzysk jest jednym z pierwszych strażników, których spotyka
                  przybysz w obozie — i jednym z najuczciwszych. Przy pierwszym
                  spotkaniu wita nowicjuszy przyjaźnie, ale od razu ostrzega:
                </p>

                <Quote>
                  <p>„Cześć. Widzę, że jesteś nowy."</p>
                </Quote>

                <p>
                  Pełni rolę informatora i przewodnika po obozie — chętnie
                  wyjaśni, kto czego uczy i jak wygląda hierarchia:
                </p>

                <Quote>
                  <p>
                    „Gorth uczy walki jednoręczną, Bard oburęczną, a Siekacz
                    może cię podszkoli w sile."
                  </p>
                </Quote>

                <p>
                  Jako szef ochrony odpowiada za wypłaty żołdu (30 bryłek rudy
                  dziennie dla strażników) i organizację wypraw, w tym
                  ekspedycji przeciwko bandytom. Jest sfrustrowany układem sił w
                  obozie — widzi, co się dzieje, ale musi wykonywać rozkazy:
                </p>

                <Quote>
                  <p>
                    „Ja... jestem szefem ochrony. Ale muszę słuchać Melkora."
                  </p>
                </Quote>

                <p>
                  Wyzysk jest postacią lojalną wobec obozu i gotową do
                  działania, gdy nadejdzie odpowiedni moment. To on organizuje
                  kluczowe wyprawy i koordynuje obronę obozu.
                </p>
              </CharacterCard>

              {/* ===== GARDHAR ===== */}
              <CharacterCard
                id="gardhar"
                name="Gardhar"
                role="Mag historyk-kulturoznawca, badacz Pradawnych, handlarz miksturami, nauczyciel magii (do 3. kręgu)"
              >
                <p>
                  Gardhar to bez wątpienia jedna z najbardziej złożonych i
                  barwnych postaci w Kolonii. Jest potężnym magiem i
                  jednocześnie najbardziej sarkastycznym człowiekiem pod
                  Barierą. Z wykształcenia historyk i kulturoznawca, z
                  konieczności — mag.
                </p>

                <p>Jego pierwsze spotkanie z bohaterem to festiwal sarkazmu:</p>

                <Quote>
                  <p>
                    „A co, wyglądam na owcę? Czy do tej cholernej Kolonii
                    trafiają tylko sami głupcy?"
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Cóż za śmiała konkluzja. A jak na to wpadłeś? Poznałeś po
                    szacie czy po praktykowaniu magii? A może po znamieniu
                    inteligencji wypisanym na mojej twarzy?"
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „A widzisz tu gdzieś jakiegoś innego durnia, który nawet nie
                    wie, po co zawraca komuś innemu dupę?!"
                  </p>
                </Quote>

                <p>
                  Pod maską cynizmu kryje się jednak fascynująca przeszłość. Sam
                  wyznaje, że magiem został z konieczności:
                </p>

                <Quote>
                  <p>
                    „Może nie wyglądam, ale z wykształcenia jestem historykiem,
                    a dokładnie kulturoznawcą. Magiem zostałem z konieczności. Z
                    badania najczęściej martwej już kultury nie można wyżyć."
                  </p>
                </Quote>

                <p>
                  Gardhar trafił do Kolonii Karnej za odkrycie, które miało być
                  przełomowe — znalazł w ukrytych kryptach świątyni Innosa
                  wzmiankę o księdze zwanej „Illuminati" i tajemniczej
                  organizacji „Strażników Tajemnicy" — Pradawnych:
                </p>

                <Quote>
                  <p>
                    „W pewnym bardzo starym woluminie, na który trafiłem
                    przypadkiem badając ukryte krypty w świątyni Innosa,
                    znalazłem wzmiankę o tej właśnie księdze."
                  </p>
                </Quote>

                <p>
                  Pod sarkastyczną, ciętą fasadą kryje się człowiek oddany nauce
                  i prawdzie, który bez wahania ryzykuje wszystko dla swoich
                  badań. Ci, którzy zdobędą jego szacunek — mogą odkryć, że
                  Gardhar jest jednym z najbardziej wartościowych sojuszników w
                  Kolonii.
                </p>
              </CharacterCard>

              {/* ===== SIEKACZ ===== */}
              <CharacterCard
                id="siekacz"
                name="Siekacz"
                role="Właściciel Karczmy / Były Rycerz, trener siły"
              >
                <p>
                  Siekacz to kolorowa postać o burzliwej przeszłości. Przy
                  głębszej rozmowie ujawnia, że przed trafieniem do Górniczej
                  Doliny był rycerzem:
                </p>

                <Quote>
                  <p>
                    „Byłem rycerzem... Wsadziły mnie za kradzież wina i pobicie
                    kilku ludzi."
                  </p>
                </Quote>

                <p>
                  Obecnie prowadzi obozową karczmę, w której Orlan stoi za
                  barem. Siekacz jest jednym z najsilniejszych strażników i nie
                  ukrywa swojego zamiłowania do alkoholu i walki:
                </p>

                <Quote>
                  <p>
                    „Szkoda, że bandyci już się skończyli. Chętnie zabiłbym
                    jeszcze kilku."
                  </p>
                </Quote>

                <p>
                  Jego karczma nosi ślady uszkodzeń — jedna ze ścian została
                  zniszczona przez katapultę Gardhara — maga, który próbował
                  otworzyć przejście do zakopanej świątyni:
                </p>

                <Quote>
                  <p>
                    „Gardhar zbudował katapultę, żeby dostać się do zakopanej
                    świątyni... Jedna z kul trafiła w moją karczmę."
                  </p>
                </Quote>

                <p>
                  Pomimo rubasznego stylu bycia, Siekacz jest lojalny wobec
                  obozu i Kazzmira. Jako trener uczy siły fizycznej, a jego
                  doświadczenie rycerskie czyni go cennym sojusznikiem w walce.
                </p>
              </CharacterCard>

              {/* ===== GORTH ===== */}
              <CharacterCard
                id="gorth"
                name="Gorth"
                role="Trener walki jednoręczną bronią"
              >
                <p>
                  Gorth to strażnik o twardym, ale nie pozbawionym ludzkich
                  odruchów charakterze. Przy pierwszym spotkaniu zaskakuje —
                  daje żebrzącej postaci 10 bryłek rudy:
                </p>

                <Quote>
                  <p>„Masz, weź to... I nie mów nikomu."</p>
                </Quote>

                <p>
                  Jest trenerem walki jednoręczną bronią — naukę wycenia na 200
                  bryłek rudy. Posiada miecz rodzinnej pamiątki, który jest
                  przedmiotem osobnego wątku.
                </p>

                <p>
                  Gorth ma również słabość — szuka czegoś mocnego do palenia i
                  jest gotów na wiele, by to zdobyć. Pod wpływem odpowiedniego
                  skręta potrafi stracić kontrolę nad sobą, co prowadzi do
                  zabawnych sytuacji.
                </p>

                <Quote>
                  <p>
                    „Masz coś... mocnego do palenia? Dymię jak smok i potrzebuję
                    czegoś naprawdę porządnego."
                  </p>
                </Quote>

                <p>
                  Gdy ktoś zdobędzie jego szacunek — Gorth okazuje się lojalnym
                  towarzyszem, gotowym złożyć przysięgę miecza nowemu przywódcy.
                </p>
              </CharacterCard>

              {/* ===== MORGHAR ===== */}
              <CharacterCard
                id="morghar"
                name="Morghar"
                role={
                  'Siłacz Obozu — Strażnik-egzekutor, odpowiedzialny za „chrzest" nowicjuszy'
                }
              >
                <p>
                  Morghar to brutalny strażnik, którego głównym zajęciem jest
                  zastraszanie i „chrzczenie" nowych przybyszów — co w praktyce
                  oznacza bicie:
                </p>

                <Quote>
                  <p>„Jak to nie przeszedłeś chrztu?"</p>
                </Quote>

                <p>
                  Współpracuje z Gorthem i ma reputację kogoś, kto najpierw
                  uderzy, a potem pyta. Jest postacią niebezpieczną, ale w
                  gruncie rzeczy prostą — szanuje siłę i odwagę.
                </p>

                <p>
                  Morghar pełni też rolę tropiciela — potrafi śledzić ludzi i
                  znajdować ukryte miejsca. Ta umiejętność prowadzi go do
                  odkrycia, które rzuca nowe światło na jednego z
                  najważniejszych mieszkańców obozu — odkrycia, od którego nie
                  da się odwrócić wzroku.
                </p>
              </CharacterCard>

              {/* ===== KOMAR ===== */}
              <CharacterCard id="komar" name="Komar" role="Strażnik Bramy">
                <p>
                  Komar to agresywny strażnik pilnujący wejścia do obozu.
                  Każdego przybysza wita z wrogością i niedowierzaniem, dając mu
                  do wyboru kilka opcji — większość z nich prowadzi do kłopotów:
                </p>

                <Quote>
                  <p>„Stój! Kto idzie?!"</p>
                </Quote>

                <p>
                  Jest znany z obsesyjnego zamiłowania do piwa — żąda od nowych
                  przybyszy dostarczenia 12 piw w ciągu dwóch dni, a w razie
                  niedotrzymania terminu bez wahania sięga po broń. Gdy jednak
                  gracz stanie się strażnikiem, Komar okazuje swoją bardziej
                  przyjazną stronę:
                </p>

                <Quote>
                  <p>„Ej, gratuluję! Teraz jesteś jednym z nas."</p>
                </Quote>
              </CharacterCard>

              {/* ===== SAND ===== */}
              <CharacterCard id="sand" name="Sand" role="Kowal obozowy">
                <p>
                  Sand to zrzędliwy, ale utalentowany kowal, który stanowi
                  kluczowe ogniwo obozu. Przy pierwszym spotkaniu daje się
                  poznać jako sarkastyczny i niechętny do rozmów:
                </p>

                <Quote>
                  <p>„Czego chcesz?"</p>
                </Quote>

                <p>
                  Odmawia uczenia kowalstwa komukolwiek — chyba że ktoś spełni
                  jego wymagania żywieniowe, dostarczając imponującą listę
                  produktów spożywczych. Sand jest wiecznym głodomorkiem, co
                  stanowi jego główną motywację:
                </p>

                <Quote>
                  <p>
                    „Jestem głodny. Ciągle głodny. Kucharz serwuje pomyje,
                    których bym świni nie dał."
                  </p>
                </Quote>

                <p>
                  Jako kowal oferuje naukę kowalstwa na dwóch poziomach, a także
                  sprzedaje zbroje — średnią za 150 piw (!) i ciężką za 1800
                  bryłek rudy.
                </p>
              </CharacterCard>

              {/* ===== CORIN ===== */}
              <CharacterCard
                id="corin"
                name="Corin (Palacz)"
                role="Samozwańczy Wojownik"
              >
                <p>
                  Corin to jedna z najbardziej barwnych, i najbardziej żałosnych
                  postaci w obozie. Przedstawia się pompatycznie jako „Corin
                  Niepokonany" i żąda datku w wysokości 30 Mroków Północy:
                </p>

                <Quote>
                  <p>
                    „Jestem Corin Niepokonany! Najlepszy wojownik w całej
                    dolinie!"
                  </p>
                </Quote>

                <p>
                  Jest uzależniony od jointów i skrywa swoje tchórzostwo za
                  brawurą. Gdy zostanie poproszony o pomoc w walce z wielką
                  bestią, jego prawdziwa natura wychodzi na jaw:
                </p>

                <Quote>
                  <p>
                    „To... to jest naprawdę duże... Może powinienem stanąć z
                    tyłu... chronić ci plecy?"
                  </p>
                </Quote>

                <p>
                  Cały swój sukces po walce przypisuje wyłącznie sobie. Jest
                  komiksową postacią obozu — nieszkodliwą, ale całkowicie
                  bezużyteczną w prawdziwej walce.
                </p>
              </CharacterCard>

              {/* ===== ORLAN ===== */}
              <CharacterCard
                id="orlan"
                name="Orlan"
                role="Barman w karczmie Siekacza"
              >
                <p>
                  Orlan jest cichy i rzeczowy — pracuje za barem w karczmie
                  Siekacza i ściśle przestrzega zasad. Odmawia obsługi
                  komukolwiek, kto nie jest strażnikiem lub członkiem obozu:
                </p>

                <Quote>
                  <p>„Nie obsługuję obcych. Piwo jest dla strażników."</p>
                </Quote>

                <p>
                  Po dołączeniu do obozu, Orlan staje się bardziej przyjazny i
                  oferuje darmowy bimber na powitanie.
                </p>
              </CharacterCard>

              {/* ===== MUZYK ===== */}
              <CharacterCard
                id="muzyk"
                name="Muzyk"
                role="Poeta / Samochwała-literat"
              >
                <p>
                  Muzyk to osobliwa postać — przedstawia się jako sławny poeta,
                  choć nosi zbroję Cieni (co tłumaczy wygodą). Trafił do
                  Górniczej Doliny za zabójstwo cenzorów, którzy próbowali
                  zakazać jego książek:
                </p>

                <Quote>
                  <p>
                    „Wyobraź sobie — chcieli zakazać moich dzieł! Więc ich
                    zabiłem."
                  </p>
                </Quote>

                <p>
                  Jest arogancki, gwałtowny i megalomański — uważa się za
                  poetycki geniusz i reaguje morderstwem na krytykę swoich
                  dzieł. Mimo to, jest jednym ze stałych mieszkańców obozu i
                  uwielbia przesiadywać w karczmie Siekacza.
                </p>
              </CharacterCard>

              {/* ===== GRUBY BUTCH ===== */}
              <CharacterCard
                id="gruby-butch"
                name="Gruby Butch (Kucharz)"
                role="Kucharz obozowy"
              >
                <p>
                  Gruby Butch to kucharz, który sam przyznaje, że jego jedzenie
                  jest niejadalne:
                </p>

                <Quote>
                  <p>
                    „No dobra... Przyznaję, że moje gotowanie nie jest idealne."
                  </p>
                </Quote>

                <p>
                  Nie jest formalnie strażnikiem i wyraźnie nie pasuje do reszty
                  garnizonu. Uczy dwóch nieoczywistych rzeczy — techniki
                  „uderzenia i okradzenia" oraz gotowania zupy warzywnej.
                </p>

                <p>
                  Jednak za fasadą nieudolnego kucharza kryje się mroczna
                  historia, którą to gracz może poznać.
                </p>
              </CharacterCard>

              {/* ===== BARD ===== */}
              <CharacterCard
                id="bard"
                name="Bard"
                role="Fechmistrz — Trener walki bronią dwuręczną"
              >
                <p>
                  Bard to fechmistrz obozu — pragmatyczny wojownik, który za
                  pieniądze uczy każdego, kto chce walczyć dwuręcznym orężem.
                  Przedstawia się krótko i rzeczowo:
                </p>

                <Quote>
                  <p>„Jestem fechmistrzem. Szkolę wojowników."</p>
                </Quote>

                <Quote>
                  <p>„Uczę ich, jak machać dwuręcznym orężem."</p>
                </Quote>

                <p>
                  Nie ukrywa, że szkolenie nie jest za darmo — ma spore długi w
                  karczmie Siekacza:
                </p>

                <Quote>
                  <p>
                    „Niestety, nie mogę szkolić cię za darmo. Potrzebuję rudy,
                    bo mam długi w karczmie Siekacza. I to spore."
                  </p>
                </Quote>

                <p>
                  Za 400 bryłek rudy oferuje solidne szkolenie — od techniki
                  trzymania miecza po kombinowanie ciosów. Jest wymagający, ale
                  rzetelny w nauce:
                </p>

                <Quote>
                  <p>
                    „Po pierwsze. Trzymaj miecz nieco wyżej. Po drugie.
                    Wyprowadzaj ciosy z góry i staraj się nacierać do przodu. Po
                    trzecie. Staraj się używać różnych ciosów. Tak, aby
                    zaskoczyć przeciwnika."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== STRAŻNIK ZBROJOWNI ===== */}
              <CharacterCard
                id="straznik-zbrojowni"
                name="Strażnik Zbrojowni"
                role="Strażnik zbrojowni, jeden z dwóch posiadaczy klucza"
              >
                <p>
                  Strażnik zbrojowni to poważny i nieugięty wojownik, którego
                  jedynym zadaniem jest pilnowanie arsenału. Przy pierwszym
                  spotkaniu jasno daje do zrozumienia, że nikt nie wejdzie do
                  zbrojowni bez pozwolenia:
                </p>

                <Quote>
                  <p>„Pilnuję, aby nikt nie wchodził do zbrojowni."</p>
                </Quote>

                <Quote>
                  <p>
                    „Tylko ja i nasz przywódca mamy klucz do tych drzwi.
                    Zresztą, dlaczego ja ci to w ogóle mówię?"
                  </p>
                </Quote>

                <p>
                  Jest całkowicie odporny na perswazję — próba przekupstwa za
                  500 bryłek kończy się alarmem i atakiem strażników. Groźby
                  również nie pomagają. Jedynie w nocy, gdy zostanie sam,
                  istnieje szansa na bezpośrednią konfrontację — choć on i wtedy
                  ostrzega:
                </p>

                <Quote>
                  <p>
                    „Nie. To ja daję ci ostatnią szansę. Odejdź stąd, póki
                    jeszcze możesz."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== CARLOS ===== */}
              <CharacterCard
                id="carlos"
                name="Carlos"
                role="Strażnik Wejścia do Kopalni"
              >
                <p>
                  Carlos to strażnik pilnujący wejścia do kopalni — kluczowego
                  punktu całego obozu. Każdy, kto chce wejść, musi się przed nim
                  wylegitymować. Kopacze muszą nosić odpowiednie spodnie, a
                  Carlos sprawdza to skrupulatnie:
                </p>

                <Quote>
                  <p>
                    „Hmm. Rzeczywiście. Nosisz spodnie kopacza. Dobra, możesz
                    przejść."
                  </p>
                </Quote>

                <p>
                  Wobec innych frakcji reaguje różnie — magów wpuszcza po
                  subtelnej groźbie kulą ognia, najemników z Nowego Obozu
                  traktuje z pogardą, a członków Sekty kwituje jednym zdaniem:
                </p>

                <Quote>
                  <p>„O, świr z Sekty. Właź i nie zawracaj mi głowy."</p>
                </Quote>

                <p>Strażników wita koleżeńsko, choć nie bez złośliwości:</p>

                <Quote>
                  <p>„Witam szanownego kompana."</p>
                </Quote>
              </CharacterCard>

              {/* ===== GERALT ===== */}
              <CharacterCard
                id="geralt"
                name="Geralt"
                role="Odpowiedzialny za codzienny przydział żywności"
              >
                <p>
                  Geralt to strażnik pełniący niewdzięczną funkcję — codziennie
                  rozdaje porcje jedzenia mieszkańcom obozu. Kopacze dostają
                  zupę kucharza, a strażnicy — szynkę, chleb i jabłko
                  sprowadzane z Khorinis:
                </p>

                <Quote>
                  <p>
                    „Jestem Geralt. Raz dziennie rozdaję każdemu mieszkańcowi
                    obozu porcję jedzenia."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== HORG ===== */}
              <CharacterCard
                id="horg"
                name="Horg"
                role="Kusznik, nadzorca kopaczy"
              >
                <p>
                  Horg to kusznik i były nauczyciel kusznictwa, który w obozie
                  pełni podwójną rolę — nadzoruje kopaczy i uczy strzelania z
                  kuszy. Przy pierwszym spotkaniu rozkazuje kopaczom brać się za
                  pracę:
                </p>

                <Quote>
                  <p>„Hej, ty! Łap za kilof i bierz się za kruszenie rudy!"</p>
                </Quote>

                <p>
                  Jest jednym z nielicznych strażników, którzy wykazują pewną
                  intuicję — coś mu mówi, żeby zostawić pewnych ludzi w spokoju,
                  choć sam nie potrafi tego wytłumaczyć:
                </p>

                <Quote>
                  <p>
                    „Dziwny z ciebie kopacz. Coś mi mówi, że powinienem zostawić
                    cię w spokoju."
                  </p>
                </Quote>

                <p>
                  Jako trener kusznictwa jest profesjonalny — naukę wycenia na
                  500 bryłek rudy i nie schodzi z ceny:
                </p>

                <Quote>
                  <p>
                    „Oczywiście, że mogę. Byłem kiedyś nauczycielem kusznictwa.
                    Ale nie zrobię tego za darmo. Najpierw chcę zobaczyć 500
                    bryłek rudy."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== VERDON ===== */}
              <CharacterCard id="verdon" name="Verdon" role="Kusznik z ambicją">
                <p>
                  Verdon to pewny siebie, choć nieco zarozumiały strażnik, który
                  sam się tytułuje najlepszym kusznikiem — z odrobiną
                  samokrytyki:
                </p>

                <Quote>
                  <p>„Jestem Verdon, najlepszy kusznik w całej kolonii!"</p>
                </Quote>

                <Quote>
                  <p>
                    „No, może trochę przesadziłem. Najlepszy kusznik w obozie. A
                    właściwie to prawie najlepszy."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== MAKIU ===== */}
              <CharacterCard id="makiu" name="Makiu" role="Strażnik Palisady">
                <p>
                  Makiu to strażnik pilnujący przejścia przez palisadę,
                  prowadzącego do serca obozu. Wita nowicjuszy z typową dla
                  garnizonu pogardą:
                </p>

                <Quote>
                  <p>„Gdzie się pchasz, młokosie?!"</p>
                </Quote>

                <Quote>
                  <p>„Skąd się biorą takie mięczaki?"</p>
                </Quote>

                <p>
                  Nieświadomie zdradza prawdziwą strukturę władzy w obozie —
                  odruchowo wymienia Melkora jako szefa, po czym szybko poprawia
                  się na Kazzmira:
                </p>

                <Quote>
                  <p>
                    „Za tą palisadą znajdziesz naszego szefa, Melkora. To znaczy
                    Kazia."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== ERIS ===== */}
              <CharacterCard
                id="eris"
                name="Eris"
                role="Kusznik, obserwator obozu"
              >
                <p>
                  Eris to lakoniczny strażnik pełniący rolę obserwatora — stoi
                  na posterunku i czeka na okazję do użycia kuszy. Na pytanie o
                  zajęcie odpowiada z irytującą szczerością:
                </p>

                <Quote>
                  <p>„Jajco."</p>
                </Quote>

                <Quote>
                  <p>„Na kretyńskie pytanie, kretyńska odpowiedź. Kapujesz?"</p>
                </Quote>

                <p>
                  Gdy w końcu zdradzi, czym się zajmuje — jego opis brzmi
                  prosto, ale złowieszczo:
                </p>

                <Quote>
                  <p>
                    „Stoję tu i czekam, aż jakiś gnojek zaatakuje jakiegoś
                    strażnika. Wtedy strzelam, zabijam gościa i znowu czekam."
                  </p>
                </Quote>

                <p>Na propozycję pomocy reaguje w jedyny sposób, jaki zna:</p>

                <Quote>
                  <p>„Odwal się, bo dostaniesz w mordę."</p>
                </Quote>

                <p>
                  Jest człowiekiem niewielu słów i prostych zasad — ktoś
                  narozrabia, Eris strzela. Koniec dyskusji.
                </p>
              </CharacterCard>

              {/* ===== ROVERD ===== */}
              <CharacterCard
                id="roverd"
                name="Roverd"
                role="Strażnik posterunkowy przy szubienicy"
              >
                <p>
                  Roverd to chyba najbardziej agresywny strażnik w całym obozie
                  — a to mówi wiele. Stoi na posterunku z widokiem na szubienicę
                  i reaguje wrogością na każdą formę kontaktu:
                </p>

                <Quote>
                  <p>
                    „A co cię to obchodzi?! Spadaj chłystku, bo zasłaniasz mi
                    widok na szubienicę."
                  </p>
                </Quote>

                <p>
                  Paradoksalnie, wpuszcza każdego bez pytania — choć robi to z
                  maksymalną niechęcią:
                </p>

                <Quote>
                  <p>
                    „Gówno mnie obchodzi, co zrobisz. Rób, co chcesz. Możesz
                    nawet nadziać się na własny miecz."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== MIGUEL ===== */}
              <CharacterCard
                id="miguel"
                name="Miguel"
                role="Piwowar Siekacza (Tylko w MT 2.5)"
              >
                <p>
                  Miguel to dawny uczeń alchemika z Khorinis, który w Kolonii
                  znalazł dla siebie niszę — odpowiada za produkcję alkoholu dla
                  karczmy Siekacza. Przy pierwszym spotkaniu przedstawia się
                  skromnie, ale z nutą ambicji:
                </p>

                <Quote>
                  <p>
                    „Nazywam się Miguel. Kiedyś terminowałem u jednego z
                    alchemików w Khorinis. A teraz odpowiadam za robienie
                    alkoholu dla Siekacza."
                  </p>
                </Quote>

                <p>
                  Za fasadą prostego piwowara kryje się prawdziwy
                  eksperymentator — Miguel nie ogranicza się do rutynowej
                  produkcji. Jego głównym surowcem jest serafis, jedna z
                  nielicznych roślin owocowych rosnących w Kolonii, ale ciągle
                  szuka nowych składników:
                </p>

                <Quote>
                  <p>
                    „Mogę przy tym trochę poeksperymentować, choć do
                    zrealizowania mojego ostatniego pomysłu brakuje mi
                    składników..."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Alkohol robię najczęściej z serafisu. To jedyna z niewielu
                    roślin owocowych rosnących w Kolonii. Myślę, że bagienne
                    ziele również można wykorzystać do destylacji."
                  </p>
                </Quote>

                <p>
                  Ci, którzy przyniosą mu naprawdę rzadkie składniki, mogą
                  odkryć, że talent Miguela sięga daleko poza zwykłe piwowarstwo
                  — aż po legendarne trunki, o których istnieniu świat dawno
                  zapomniał.
                </p>
              </CharacterCard>

              {/* ===== WISLAV ===== */}
              <CharacterCard
                id="wislav"
                name="Wislav"
                role="Strażnik z Porachunkami (Tylko w MT 2.5)"
              >
                <p>
                  Wislav to umięśniony, postawny strażnik, który spędza czas
                  między ćwiczeniami z mieczem, rozmowami przy karczmie a nocną
                  wartą. Przy pierwszym spotkaniu nie marnuje czasu na
                  uprzejmości — od razu ocenia, czy rozmówca nadaje się do
                  roboty:
                </p>

                <Quote>
                  <p>
                    „Zaczekaj chwilę — wyglądasz na silnego... i na kogoś, kto
                    nie zadaje zbyt wielu pytań..."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Mam dla ciebie zadanie. Proste zadanie, jak dla takiego
                    wojownika jak ty."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== MAKAJ ===== */}
              <CharacterCard
                id="makaj"
                name="Makaj"
                role="Zaginiony Zwiadowca (Tylko w MT 2.5)"
              >
                <p>
                  Makaj to młody strażnik, którego Melkor wybrał na zwiadowcę —
                  co samo w sobie mówi wiele o tym, jak „prawa ręka" Kazzmira
                  dobiera ludzi do zadań.
                </p>

                <p>
                  Jego jedyny dialog zdradza, kim jest naprawdę — lojalnym, ale
                  ograniczonym człowiekiem Melkora:
                </p>

                <Quote>
                  <p>
                    „Jestem osobistym strażnikiem Melkora. Mam pilnować tego
                    śmiecia tu, by dobrze robił skręty. Nie zawracaj mi głowy."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== KOPACZE ===== */}
              <div id="kopacze">
                <h2 className={styles.sectionTitle}>Kopacze z obozu</h2>
              </div>

              <CharacterCard
                id="seziel"
                name="Seziel"
                role="Kopacz / Były Strażnik Królewski"
              >
                <p>
                  Seziel to jeden z nielicznych ludzi w Kolonii Karnej, którzy
                  nie trafili tu jako więźniowie. Jest byłym królewskim
                  strażnikiem, który dobrowolnie zgłosił się na posterunek w
                  Kolonii — decyzja, której najwyraźniej głęboko żałuje.
                </p>

                <Quote>
                  <p>„Nie trafiłem tu jako więzień do jasnej cholery!"</p>
                </Quote>

                <Quote>
                  <p>
                    „Jestem królewskim strażnikiem. Gdyby nie to, że większość
                    strażników przyłączyła się do bandytów, to więźniowie nie
                    mieliby z nami szans."
                  </p>
                </Quote>

                <p>Robi skręty dla Siekacza.</p>
              </CharacterCard>

              <CharacterCard
                id="marcel"
                name="Marcel"
                role="Kopacz / Donosiciel — uwięziony w klatce"
              >
                <p>
                  Marcel to kopacz, który próbował zrobić to, co uważał za
                  słuszne — i zapłacił za to wysoką cenę. Gdy Siekacz zaczął się
                  wyżywać na kopaczach, Marcel postanowił donieść na niego
                  Melkorowi. Problem w tym, że Melkora to nie obchodziło.
                </p>

                <Quote>
                  <p>
                    „Próbowałem donieść Melkorowi na Siekacza. Ten idiota wyżywa
                    się na kopaczach."
                  </p>
                </Quote>

                <p>
                  Gdy Siekacz dowiedział się o donosie, pobił Marcela tak, że
                  ten przez trzy dni nie wiedział kim jest. Obudził się już w
                  klatce.
                </p>

                <Quote>
                  <p>
                    „Pobił mnie. Pobił mnie tak, że przez 3 dni nie wiedziałem,
                    kim jestem."
                  </p>
                </Quote>
              </CharacterCard>

              <CharacterCard id="mark" name="Mark" role="Kopacz">
                <p>
                  Mark jest pragmatykiem i przetrwańcem. Wie, że tempo pracy
                  narzucane przez strażników jest zabójcze, dlatego regularnie
                  wymyka się do ukrytej kryjówki, żeby odpocząć i nabrać sił.
                </p>

                <Quote>
                  <p>
                    „Słuchaj. Jakbym pracował tyle ile mi każą, to już dawno bym
                    nie żył."
                  </p>
                </Quote>
              </CharacterCard>

              <CharacterCard id="ben" name="Ben" role="Kopacz / Brutal">
                <p>
                  Ben to typowy obozowy opryszek — silny, agresywny i nastawiony
                  wyłącznie na siebie.
                </p>

                <Quote>
                  <p>„Hej, szmaciarzu!"</p>
                </Quote>

                <Quote>
                  <p>
                    „Wkurza mnie, że biegasz po obozie jak kretyn i nic nie
                    robisz."
                  </p>
                </Quote>

                <p>
                  Wymusza rudę od słabszych, twierdząc, że odwala za nich całą
                  robotę. Kto odmówi — dostaje w twarz. Mimo pozorów prostaka,
                  Ben ma ambicje — marzy o awansie na strażnika, a potem na
                  magnata.
                </p>

                <Quote>
                  <p>
                    „Niedługo zostanę magnatem, a wtedy tacy jak ty, będą
                    siedzieli w klatkach."
                  </p>
                </Quote>

                <Quote>
                  <p>„HAHAHHAHAHAHHAHAHHA!!! HAHAHAHAHHAHAA!!!!!"</p>
                </Quote>
              </CharacterCard>

              <CharacterCard
                id="rendi"
                name="Rendi"
                role="Kopacz / Nieformalny przywódca kopaczy"
              >
                <p>
                  Rendi to cichy lider kopaczy — nie z nadania, a z
                  konieczności. To on martwi się o zapasy jedzenia, zna każdego
                  kopacza po imieniu i wie, co kto potrafi. Jest dobrze
                  poinformowany o relacjach w obozie.
                </p>

                <Quote>
                  <p>
                    „Chodzi o to, że kończą nam się zapasy jedzenia, które
                    dostaliśmy od jednego ze strażników."
                  </p>
                </Quote>
              </CharacterCard>

              <CharacterCard
                id="dorm"
                name="Dorm"
                role="Kopacz — ciężko chory, na skraju śmierci"
              >
                <p>
                  Dorm jest w najgorszym stanie ze wszystkich kopaczy w obozie.
                  Ledwo żyje — jest chory, słaby i pobity przez strażników,
                  którzy złoszczą się, że nic nie robi.
                </p>

                <Quote>
                  <p>
                    „Od kilku dni ledwo żyję. Strażników coraz bardziej wkurza,
                    że nic nie robię."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Co chwilę dostaję od nich w mordę. Ogólnie mogę powiedzieć,
                    że chyba już czas umierać."
                  </p>
                </Quote>

                <p>
                  Dorm potrzebuje leków, które robił dla niego pewien alchemik
                  mający swoją chatę nad opuszczoną kopalnią. Niestety, od kiedy
                  strażnicy go „zgarnęli", nie może opuścić obozu. Pogodził się
                  ze śmiercią i mówi o niej otwarcie, bez żalu — raczej z ulgą.
                </p>

                <Quote>
                  <p>
                    „Ale to nic. Już niedługo uwolnię się od życia. Wreszcie
                    skończy się ten cholerny koszmar!"
                  </p>
                </Quote>
              </CharacterCard>

              <CharacterCard
                id="kopacze-kryjowka"
                name="Bezimienni Kopacze z kryjówki"
                role="Kopacze ukrywający się w tajnej kryjówce"
              >
                <p>
                  Dwóch bezimiennych kopaczy odkryło sposób na przetrwanie w
                  kopalni — krótkie przerwy w ukrytym miejscu, o którym
                  strażnicy nie wiedzą. Mają nawet kilku sprzymierzeńców wśród
                  strażników.
                </p>

                <Quote>
                  <p>
                    „Odwalamy całą brudną robotę za strażników i nic z tego nie
                    mamy. Dlatego robimy sobie 'krótkie' przerwy."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Macie przyjaciół wśród strażników?" — „Oczywiście. Jak
                    każdy kopacz, który nie dostaje codziennie w ryj."
                  </p>
                </Quote>
              </CharacterCard>

              <CharacterCard
                id="tizgar"
                name="Tizgar"
                role="Kopacz / Czy aby na pewno? (Tylko w MT 2.5)"
              >
                <p>
                  Tizgar to kopacz, który na pierwszy rzut oka niczym się nie
                  wyróżnia. Pracuje jak inni, je tę samą paskudną zupę,
                  większość czasu spędza siedząc i odpoczywając. Ale czy, aby na
                  pewno jest zwykłym kopaczem?
                </p>
              </CharacterCard>

              <CharacterCard id="boris" name="Boris" role="Kopacz z kopalni">
                <p>
                  Boris to wyczerpany i zrozpaczony kopacz, pracujący w kopalni
                  w nieludzkich warunkach. Już przy pierwszym spotkaniu nie
                  ukrywa frustracji:
                </p>

                <Quote>
                  <p>
                    „Do cholery! Nic nie jest w porządku. Mam już dość tej
                    cholernej roboty. Strażnicy wyrżnęli już połowę kopaczy
                    tylko za to, że nie mieli już sił pracować. Jak tak dalej
                    pójdzie, to sami będą musieli kopać rudę. He he he..."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== UCIEKINIERZY ===== */}
              <div id="uciekinierzy">
                <h2 className={styles.sectionTitle}>Uciekinierzy z kopalni</h2>
              </div>

              <CharacterCard id="sanches" name="Sanches" role="Zbiegły Kopacz">
                <p>
                  Sanches jest najbardziej opanowany z uciekinierów. Żyje na
                  własną rękę — jest nieufny, ale nie wrogi. Jako jedyny z
                  trójki potrafi spokojnie rozmawiać i dzieli się istotnymi
                  spostrzeżeniami.
                </p>

                <Quote>
                  <p>„Byłem kopaczem, a bo co?"</p>
                </Quote>

                <Quote>
                  <p>
                    „Kilku z nas stwierdziło, że lepiej zacząć żyć na własną
                    rękę i to wszystko."
                  </p>
                </Quote>
              </CharacterCard>

              <CharacterCard
                id="martinez"
                name="Martinez"
                role="Zbiegły Kopacz / Paranoik"
              >
                <p>
                  Martinez to człowiek na krawędzi. Żyje w ciągłym strachu przed
                  strażnikami i nie zamierza wracać do kopalni za żadną cenę.
                </p>

                <Quote>
                  <p>
                    „Byłem! Już nie wezmę kilofa do ręki. Chyba, że po to, aby
                    rozwalić nim łeb Gomeza."
                  </p>
                </Quote>
              </CharacterCard>

              <CharacterCard id="popo" name="Popo" role="Zbiegły Kopacz">
                <p>
                  Popo to najprzyjemniejszy z uciekinierów — spokojny, uprzejmy
                  i otwarty na rozmowę. Udało mu się przekupić Drake'a i
                  wydostać z kopalni. Teraz odpoczywa w okolicach chaty
                  alchemika.
                </p>

                <Quote>
                  <p>
                    „Ile można harować, kiedy inni spijają miód. Miałem już tego
                    dosyć. To nie jest życie, tylko wegetacja."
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
