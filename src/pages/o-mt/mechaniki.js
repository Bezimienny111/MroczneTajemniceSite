import React from "react";
import Layout from "@theme/Layout";
import useTocHighlight from "../../hooks/useTocHighlight";
import styles from "./omt.module.css";

export default function Mechaniki() {
  const sections = [
    { id: "mt", label: "Mroczne Tajemnice" },
    { id: "mt-walka", label: "System walki", indent: true },
    { id: "mt-balans", label: "Balans rozgrywki", indent: true },
    { id: "mt-przedmioty", label: "Przedmioty", indent: true },
    { id: "mt-umiejetnosci", label: "Umiejętności", indent: true },
    { id: "mt-kowalstwo", label: "Kowalstwo i ostrzenie", indent: true },
    { id: "mt-czary", label: "System czarów", indent: true },
    { id: "mt-skrypty", label: "Skrypty dla modderów", indent: true },
    { id: "mt25", label: "Mroczne Tajemnice 2.5" },
    { id: "mt25-handel", label: "Handel", indent: true },
    { id: "mt25-obrazenia", label: "System obrażeń", indent: true },
    { id: "mt25-bieglosc", label: "Biegłość walki", indent: true },
    {
      id: "mt25-zlodziejskie",
      label: "Umiejętności złodziejskie",
      indent: true,
    },
    { id: "mt25-celowanie", label: "Celowanie i sprint", indent: true },
    { id: "mt25-arena", label: "Arena", indent: true },
    { id: "mt25-alchemia", label: "Alchemia", indent: true },
    { id: "mt25-regeneracja", label: "Regeneracja many", indent: true },
    { id: "mt25-rozwoj", label: "Rozwój postaci", indent: true },
    { id: "mt25-swiat", label: "Świat", indent: true },
    { id: "mt25-inne", label: "Pozostałe zmiany", indent: true },
    { id: "mt25-osiagniecia", label: "Osiągnięcia", indent: true },
    { id: "zrodla", label: "Źródła" },
  ];

  const { activeId, handleTocClick } = useTocHighlight(sections);

  return (
    <Layout title="Mechaniki" description="Mechaniki w Mrocznych Tajemnicach">
      <div className={styles.pageWrapper}>
        <div className={styles.container}>
          <h1 className={styles.title}>Mechaniki</h1>
          <p className={styles.subtitle}>
            Mechaniki i balans rozgrywki w Mrocznych Tajemnicach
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
              {/* ═══════════════ MROCZNE TAJEMNICE ═══════════════ */}
              <div id="mt">
                <h2 className={styles.sectionTitle}>Mroczne Tajemnice</h2>
              </div>

              <div id="mt-walka">
                <h3>System walki</h3>
                <p>
                  W porównaniu z oryginalnym Gothiciem zmienił się system nauki
                  walki. Zamiast poziomów biegłości mamy do czynienia ze znanymi
                  z sequela procentami. Takie rozwiązanie zostało zastosowane ze
                  względu na ilość Punktów Doświadczenia, które mają bezpośredni
                  wpływ na levelowanie postaci.
                </p>
                <p>
                  Wprowadzono także większe stopniowanie broni jedno- i
                  dwuręcznej, co daje graczowi więcej możliwości wyboru oręża na
                  każdym etapie rozgrywki.
                </p>
              </div>

              <div id="mt-balans">
                <h3>Balans rozgrywki</h3>
                <p>
                  W wersji bazowej modyfikacji balans rozgrywki nie był idealny
                  — o ile na początku rzeczywiście jest trudno i na każdym kroku
                  musimy uważać na to, co robimy, to z czasem, po osiągnięciu
                  pewnego poziomu, rozgrywka stawała się zbyt prosta, niemalże
                  nudna.
                </p>
                <p>
                  W patchu 2.0 poprawiono balans: zmniejszono ilość rudy do
                  zdobycia, przepisano system przyznawania Punktów Życia. Rzadko
                  znajdziemy bryłki przy ciałach zabitych przeciwników, a sama
                  ruda stała się istotniejszym składnikiem podczas ostrzenia czy
                  wykuwania najlepszego oręża. Wyższy poziom trudności jest
                  odpowiedzią na sugestie graczy i docenią go przede wszystkim
                  „stare wygi" Gothica.
                </p>
                <p>
                  Modyfikacja oferuje trzy poziomy trudności, a poziom trudności
                  został podniesiony porównywalnie z Gothic II: Noc Kruka.
                </p>
              </div>

              <div id="mt-przedmioty">
                <h3>Przedmioty</h3>
                <p>
                  Do modyfikacji dodano sporo nowych przedmiotów: hełmy,
                  pancerze, broń białą, dystansową, amulety, pierścienie,
                  magiczne kryształy, mikstury i wiele innych. Trochę zachwiało
                  to „gospodarkę" itemów z oryginalnej wersji gry, gdzie było
                  ich znacznie mniej, ale zabieg ten dodatkowo urozmaicił
                  rozgrywkę i zwiększył arsenał dostępnej broni.
                </p>
                <p>
                  Ciekawym elementem jest Miecz Żywiołów. Ostrze jak i
                  odpowiednie runy, którymi ładuje się oręż, znajdziemy rozsiane
                  w całej Kolonii i w nowych lokacjach. Miecza mogą używać tylko
                  mistrzowie broni jednoręcznej.
                </p>
              </div>

              <div id="mt-umiejetnosci">
                <h3>Umiejętności</h3>
                <p>Modyfikacja wprowadza nowe umiejętności specjalne:</p>
                <ul>
                  <li>
                    <strong>Alchemia</strong> — gracz może z pomocą alchemika
                    tworzyć mikstury
                  </li>
                  <li>
                    <strong>Kowalstwo</strong> — możliwość wykuwania oręża w
                    dużo ciekawszy i bardziej rozbudowany sposób niż w
                    podstawowej wersji gry
                  </li>
                  <li>
                    <strong>Gotowanie</strong> — przygotowywanie posiłków
                  </li>
                  <li>
                    <strong>Warzenie trunków</strong> — tworzenie napojów i
                    trunków
                  </li>
                  <li>
                    <strong>Ostrzenie broni</strong> — mini-gierka wymagająca
                    refleksu
                  </li>
                </ul>
                <p>
                  Ciekawym dodatkiem jest broń „osobista", którą każdy gracz
                  może wykuć według własnych predyspozycji.
                </p>
              </div>

              <div id="mt-kowalstwo">
                <h3>Kowalstwo i ostrzenie</h3>
                <p>
                  System kowalstwa w Mrocznych Tajemnicach jest dużo bardziej
                  rozbudowany niż w oryginalnej grze. Gracz może nauczyć się jak
                  wykuwać oręż, a ruda stała się istotniejszym składnikiem
                  podczas ostrzenia czy wykuwania najlepszego oręża.
                </p>
                <p>
                  Aby naostrzyć broń, gracz będzie musiał wykazać się refleksem
                  w specjalnej mini-gierce. Sam proces ostrzenia jest
                  interaktywny i wymaga od gracza zręczności.
                </p>
              </div>

              <div id="mt-czary">
                <h3>System czarów</h3>
                <p>
                  Modyfikacja wprowadza zupełnie nowy system tworzenia i
                  używania czarów. Gracz ma do dyspozycji gamę nowych czarów
                  oraz innowacyjny sposób ich tworzenia, znacząco różniący się
                  od oryginalnego systemu magii z Gothica.
                </p>
              </div>

              <div id="mt-skrypty">
                <h3>Skrypty dla modderów</h3>
                <p>
                  Do paczki z modem dodano wykorzystane w projekcie skrypty.
                  Każdy, komu przyjdzie ochota na stworzenie własnej
                  modyfikacji, może z nich skorzystać. Autorzy wymagają jedynie,
                  aby uwzględnić informację o tym w creditach i samych
                  skryptach. Skrypty te potencjalny modder może potraktować jak
                  swoisty samouczek.
                </p>
              </div>

              {/* ═══════════════ MROCZNE TAJEMNICE 2.5 ═══════════════ */}
              <div id="mt25">
                <h2 className={styles.sectionTitle}>Mroczne Tajemnice 2.5</h2>
              </div>

              <div id="mt25-handel">
                <h3>Handel</h3>
                <p>
                  System handlu w Mrocznych Tajemnicach 2.5 przeszedł gruntowną
                  przebudowę, która znacząco usprawnia wymianę towarów.
                </p>
                <ul>
                  <li>
                    <strong>Automatyczne rozliczanie rudy</strong> — gracz nie
                    musi już ręcznie dokładać rudy z ekwipunku. Jeśli posiada
                    wystarczającą ilość, ruda zostaje automatycznie rozliczona
                    podczas transakcji.
                  </li>
                  <li>
                    <strong>Ruda u handlarzy</strong> — handlarze nie posiadają
                    rudy w swoim ekwipunku. Jest ona dodawana automatycznie w
                    ramach rozliczania handlu.
                  </li>
                  <li>
                    <strong>Mnożniki cenowe</strong> — różne towary posiadają
                    różne mnożniki cenowe przy sprzedaży. Nie każdy przedmiot
                    jest wart tyle samo w oczach kupca.
                  </li>
                  <li>
                    <strong>Ograniczenia handlu</strong> — przy włączonym trybie
                    ograniczenia handlu, handlarze skupują wyłącznie konkretne
                    rodzaje towarów.
                  </li>
                </ul>
              </div>

              <div id="mt25-obrazenia">
                <h3>System obrażeń</h3>
                <p>
                  Obrażenia zadawane przez różne typy broni zależą od
                  odpowiednich atrybutów postaci:
                </p>
                <ul>
                  <li>
                    <strong>Łuki i kusze</strong> — skalują się ze zręcznością.
                  </li>
                  <li>
                    <strong>Bronie białe</strong> — skalują się z siłą.
                  </li>
                  <li>
                    <strong>Magia</strong> — skaluje się z pradawną wiedzą.
                  </li>
                  <li>
                    <strong>Kostury</strong> — zadają obrażenia magiczne.
                    Pradawna wiedza dodaje im obrażenia ignorujące pancerz, ale
                    kostury nie skalują się z siłą.
                  </li>
                </ul>
              </div>

              <div id="mt25-bieglosc">
                <h3>Biegłość walki</h3>
                <p>
                  Wraz ze wzrostem procentowej umiejętności walki danym typem
                  broni, rośnie szansa na zadawanie obrażeń krytycznych. Bonus
                  do szansy na krytyk pojawia się co kilka procent biegłości i
                  jest różny dla każdego typu broni — warto więc specjalizować
                  się w wybranym orężu.
                </p>
              </div>

              <div id="mt25-zlodziejskie">
                <h3>Umiejętności złodziejskie</h3>
                <p>
                  Otwieranie zamków i kradzież kieszonkowa zostały połączone w{" "}
                  <strong>
                    <em>jedną wspólną umiejętność złodziejską</em>
                  </strong>
                  .
                </p>
                <p>Zmiany w otwieraniu zamków i kradzieży:</p>
                <ul>
                  <li>
                    Otwieranie zamków — zręczność wpływa na szansę złamania się
                    wytrychu. Powyżej 100 punktów zręczności szansa na złamanie
                    wytrychu spada do zera.
                  </li>
                  <li>
                    Kradzież kieszonkowa — znaczek dolara przy imieniu postaci
                    oznacza, że można ją okraść. Wyświetla się nawet wtedy, gdy
                    gracz nie spełnia jeszcze wymagań. Niektóre postacie
                    wymagają II poziomu umiejętności złodziejskich, aby
                    uaktywnić dialog kradzieży.
                  </li>
                </ul>
              </div>

              <div id="mt25-celowanie">
                <h3>Celowanie i sprint</h3>
                <ul>
                  <li>
                    <strong>Swobodne celowanie</strong> — wbudowane w mod
                    swobodne celowanie można włączyć lub wyłączyć w ustawieniach
                    gry.
                  </li>
                  <li>
                    <strong>Pierścień wsparcia</strong> — w trakcie gry gracz
                    znajdzie Pierścień wsparcia, który umożliwia nieograniczony
                    sprint. Można go włączać i wyłączać podczas noszenia
                    pierścienia — wystarczy nacisnąć i przytrzymać klawisz{" "}
                    <code>END</code> do pojawienia się komunikatu.
                  </li>
                </ul>
              </div>

              <div id="mt25-arena">
                <h3>Arena w Starym Obozie</h3>
                <p>
                  Arena w Starym Obozie została całkowicie przebudowana. Nowa
                  mechanika walk zapewnia lepszą czytelność starć i wprowadza
                  dedykowane zadanie związane z walkami na arenie.
                </p>
              </div>

              <div id="mt25-alchemia">
                <h3>Alchemia</h3>
                <p>
                  Do gry dodano system alchemii, umożliwiający tworzenie stałych
                  eliksirów wzmacniających postać:
                </p>
                <ul>
                  <li>Dostępnych jest 5 rodzajów stałych eliksirów.</li>
                  <li>
                    Eliksiry siły, zręczności i many wymagają specjalnego
                    składnika poza standardowymi roślinami.
                  </li>
                  <li>
                    Każda mikstura wymaga odpowiednich roślin, które otrzymały
                    nowe opisy ułatwiające identyfikację.
                  </li>
                  <li>
                    Alchemii uczy stary alchemik, od którego można również kupić
                    przepisy.
                  </li>
                </ul>
              </div>

              <div id="mt25-regeneracja">
                <h3>Regeneracja many</h3>
                <p>Wprowadzono dwupoziomową umiejętność regeneracji many:</p>
                <ul>
                  <li>
                    <strong>Poziom I</strong> — nauczany przez nauczycieli
                    magii.
                  </li>
                  <li>
                    <strong>Poziom II</strong> — zdobywany wraz z zaklinaniem
                    kryształów.
                  </li>
                </ul>
                <p>
                  Umiejętność ta pozwala na bardziej dynamiczną rozgrywkę
                  magiem, eliminując konieczność ciągłego korzystania z mikstur
                  many.
                </p>
              </div>

              <div id="mt25-rozwoj">
                <h3>Rozwój postaci</h3>
                <p>
                  Koszt punktów nauki przy rozwoju postaci jest stały — gracz
                  nie musi się przejmować odkładaniem bonusów na później.
                  Ułatwia to planowanie rozwoju i sprawia, że każdy punkt nauki
                  ma przewidywalną wartość na każdym etapie gry.
                </p>
              </div>

              <div id="mt25-swiat">
                <h3>Świat</h3>
                <ul>
                  <li>
                    Dodano nowy obóz bandytów w miejscu, gdzie w Gothic II
                    znajduje się Gestath.
                  </li>
                  <li>Rozbudowano obóz Aidana.</li>
                  <li>Rozbudowano obóz Ratforda i Draxa.</li>
                  <li>Wypełniono świat roślinnością.</li>
                </ul>
              </div>

              <div id="mt25-inne">
                <h3>Pozostałe zmiany</h3>
                <ul>
                  <li>
                    <strong>Nieśmiertelność NPC</strong> — duża część postaci
                    posiada ustawioną nieśmiertelność ze względów fabularnych.
                    Nie opłaca się atakować każdego napotkanego NPC-a.
                  </li>
                  <li>
                    <strong>Znane ograniczenia silnika</strong> — silnik Gothic
                    1 posiada pewne ograniczenia techniczne. Mogą występować
                    drobne anomalie, np. z teksturami. Jeśli nie można wejść w
                    interakcję z NPC-em, warto odejść poza zasięg renderowania i
                    wrócić, lub zapisać i wczytać grę.
                  </li>
                </ul>
              </div>

              <div id="mt25-osiagniecia">
                <h3 style={{ position: "relative", display: "inline-block" }}>
                  Osiągnięcia
                  <span
                    className={styles.secretLetter}
                    onClick={() => (window.location.href = "/o-mt/osiagniecia")}
                    role="link"
                    tabIndex={-1}
                  />
                </h3>
                <p>
                  W wersji 2.5 wprowadzono do gry osiągnięcia. Są to 4 ukryte
                  rzeczy do zrobienia — nieoczywiste i zaskakujące.
                </p>
              </div>

              {/* ═══════════════ ŹRÓDŁA ═══════════════ */}
              <div id="zrodla">
                <h2 className={styles.sectionTitle}>Źródła</h2>
                <ul>
                  <li>
                    <a
                      href="https://polter.pl/gry/Gothic-Mroczne-Tajemnice-szczypta-refleksji-c20771"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Polter.pl — Gothic: Mroczne Tajemnice – szczypta refleksji
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://gothic.fandom.com/pl/wiki/Mroczne_Tajemnice"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Gothic Wiki — Mroczne Tajemnice
                    </a>
                  </li>
                </ul>
              </div>

              <p className={styles.wipNote}>
                Strona będzie uzupełniana o kolejne informacje.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
