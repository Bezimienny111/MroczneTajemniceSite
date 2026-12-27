import React from "react";
import Layout from "@theme/Layout";
import useTocHighlight from "../../hooks/useTocHighlight";
import styles from "./omt.module.css";

export default function Opis() {
  const sections = [
    { id: "mt", label: "Mroczne Tajemnice" },
    { id: "mt-wprowadzenie", label: "Wprowadzenie", indent: true },
    { id: "mt-cechy", label: "Główne cechy", indent: true },
    { id: "mt-lokacje-potwory", label: "Lokacje i potwory", indent: true },
    { id: "mt-orzez-umiejetnosci", label: "Oręż i umiejętności", indent: true },
    { id: "mt-areny", label: "Areny i zakłady", indent: true },
    { id: "mt-klimat", label: "Klimat i trudność", indent: true },
    { id: "mt-patch", label: "Patch 2.0", indent: true },
    { id: "mt25", label: "Mroczne Tajemnice 2.5" },
    { id: "mt25-opis", label: "O modyfikacji", indent: true },
    { id: "mt25-glowne", label: "Główne zmiany", indent: true },
    { id: "mt25-251", label: "Zmiany w wersji 2.5.1", indent: true },
    { id: "mt25-252", label: "Zmiany w wersji 2.5.2", indent: true },
    { id: "dw", label: "Submod: Dziewice Wyginęły" },
    { id: "dw-opis", label: "O submodzie", indent: true },
    { id: "dw-zmiany", label: "Lista zmian", indent: true },
    { id: "zrodla", label: "Źródła" },
  ];

  const { activeId, handleTocClick } = useTocHighlight(sections);

  return (
    <Layout title="Opis" description="Opis modyfikacji Mroczne Tajemnice">
      <div className={styles.pageWrapper}>
        <div className={styles.container}>
          <h1 className={styles.title}>Opis</h1>
          <p className={styles.subtitle}>Opis modyfikacji Mroczne Tajemnice</p>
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

              <div id="mt-wprowadzenie">
                <h3>Wprowadzenie</h3>
                <p>
                  Mroczne Tajemnice to modyfikacja do gry Gothic stworzona przez
                  grupę PoziomkaZ. Mod dodaje wiele innowacyjnych rozwiązań, jak
                  i ubarwia grę nowym wątkiem fabularnym, wieloma nowymi
                  bohaterami oraz innymi dodatkami, które zostały przygotowane z
                  myślą o fanach gier Gothic. Modyfikacja jest przeznaczona dla
                  wszystkich tych, którzy po ukończeniu gry Gothic czuli
                  niedosyt wynikający z braku pewnych elementów w grze.
                </p>
              </div>

              <div id="mt-cechy">
                <h3>Główne cechy</h3>
                <ul>
                  <li>
                    Rozbudowana, wielowątkowa fabuła z możliwością wyboru przez
                    gracza drogi postępowania oraz kilkoma wariantami zakończeń
                    gry
                  </li>
                  <li>
                    Około 80 nowych NPC-tów z dubbingiem autorstwa thePoziomkaZ
                  </li>
                  <li>
                    Kilka nowych lokacji: opuszczona kopalnia, podziemna
                    świątynia, tajemnicza wyspa, podziemny świat
                  </li>
                  <li>Nowe obozy</li>
                  <li>Możliwość dołączenia do nowej, potężnej gildii</li>
                  <li>
                    Nowy system tworzenia i używania czarów oraz gama nowych
                    czarów
                  </li>
                  <li>
                    Nowe umiejętności: kowalstwo, gotowanie, warzenie trunków
                  </li>
                  <li>
                    Nowe przedmioty: oręż, zbroje, hełmy, amulety, pierścienie,
                    magiczne kryształy, mikstury
                  </li>
                  <li>
                    Całkowicie nowe potwory oraz modyfikacje starych — nowe,
                    bardzo potężne bestie
                  </li>
                  <li>
                    Potężny Miecz Żywiołów, który można zakląć 4 pieczęciami,
                    aby uzyskać moc runiczną
                  </li>
                  <li>Cięższy, doroślejszy klimat</li>
                  <li>Trzy poziomy trudności</li>
                  <li>
                    Podmiana tekstur na te z Gothic II i Gothic II: Noc Kruka
                  </li>
                  <li>Możliwość zostania przywódcą obozu</li>
                  <li>Wiele ciekawych easter eggów</li>
                  <li>Masa nowych, niezwiązanych z głównym wątkiem zadań</li>
                </ul>
              </div>

              <div id="mt-lokacje-potwory">
                <h3>Lokacje i potwory</h3>
                <p>
                  W modyfikacji znajdziemy zupełnie nowe i bardzo ciekawe
                  lokacje, które dostarczą graczowi wielu niezapomnianych
                  wrażeń. Wśród nich znajdują się m.in. opuszczona kopalnia,
                  podziemna świątynia, tajemnicza wyspa czy podziemny świat.
                  Nowe potwory dostarczą graczowi silnych wrażeń, gdyż walka z
                  nimi bynajmniej do najłatwiejszych należeć nie będzie. Losowy
                  respawn potworów także może czasami wprowadzić gracza w
                  niemałe zdumienie, a także zwiększy zdobyte doświadczenie.
                </p>
              </div>

              <div id="mt-orzez-umiejetnosci">
                <h3>Oręż i umiejętności</h3>
                <p>
                  Mroczne Tajemnice umożliwiają korzystanie z bardzo szerokiego
                  wachlarza nowego oręża, zbroi, hełmów jak i nowych czarów.
                  Bezimienny będzie mógł także nauczyć się nowych umiejętności
                  specjalnych, z których jedną jest kowalstwo. Dodatkowo będzie
                  można posiąść wiedzę o gotowaniu, ostrzeniu broni i warzeniu
                  trunków, co w realiach kolonii karnej jest dość przydatnym
                  urozmaiceniem.
                </p>
                <p>
                  Ciekawym elementem jest broń „osobista", którą każdy gracz
                  może wykuć według własnych predyspozycji. Potężny Miecz
                  Żywiołów — ostrze jak i odpowiednie runy, którymi ładuje się
                  oręż — znajdziemy rozsiane w całej Kolonii i w nowych
                  lokacjach. Miecza mogą używać tylko mistrzowie broni
                  jednoręcznej.
                </p>
                <p>
                  System kilku rozmieszczonych w Kolonii teleportów znacznie
                  przyspieszy przemieszczanie się Bezimiennego.
                </p>
              </div>

              <div id="mt-areny">
                <h3>Areny i zakłady</h3>
                <p>
                  Tajemnice oferują możliwość obstawiania jak i wzięcia udziału
                  w walkach na kilku arenach. Na jednej z nich, znajdującej się
                  na uboczu, Bezimienny będzie mógł stoczyć walkę na śmierć i
                  życie, a nagroda może przejść jego najśmielsze oczekiwania.
                  Ciekawy system losowych walk dodatkowo uatrakcyjnia
                  przeprowadzanie zakładów. Możliwe jest również podjęcie i
                  obstawienie walk na arenie Starego Obozu.
                </p>
              </div>

              <div id="mt-klimat">
                <h3>Klimat i trudność</h3>
                <p>
                  Poziom trudności został podniesiony porównywalnie z Gothic II:
                  Noc Kruka. Zwiększona trudność to nie tylko mocniejsze bestie
                  i przeciwnicy — to przede wszystkim klimat ciągłego
                  zagrożenia, jakim gracz przesiąknie w niektórych obozach. Tym
                  razem Bezimienny poczuje, że znajduje się w prawdziwej kolonii
                  karnej, w miejscu, gdzie bez powodu można stracić życie, a
                  czasem nawet coś więcej…
                </p>
              </div>

              <div id="mt-patch">
                <h3>Patch 2.0 (ver. 1.04)</h3>
                <p>
                  Patch 2.0 to coś więcej niż tylko poprawione błędy poprzednich
                  wersji — to sporo zmian, w tym także fabularnych. Główne
                  zmiany:
                </p>
                <ul>
                  <li>Dubbing nowych kwestii dialogowych</li>
                  <li>
                    Poprawione błędy ortograficzne, gramatyczne i stylistyczne
                  </li>
                  <li>Poprawione tłumaczenie CDP</li>
                  <li>
                    Naprawione wszystkie bugi (w tym gra w kości u Yrpena)
                  </li>
                  <li>Zwiększony poziom trudności z poprawionym balansem</li>
                  <li>Nowa walka z Urizielem</li>
                  <li>Nowe potwory, NPC, zadania i przedmioty</li>
                  <li>
                    Ostrzenie broni w formie mini-gierki wymagającej refleksu
                  </li>
                  <li>
                    Zmieniony koncert In Extremo — 7 utworów, ponad 33 minuty
                  </li>
                  <li>Zmieniona muzyka Muzycznego Kryształu</li>
                  <li>Więcej easter eggów</li>
                  <li>
                    Nowy epilog gry nadający innego znaczenia słowom Xardasa z
                    początku Gothic 2
                  </li>
                  <li>Nowe zadanie związane z ochroną konwojów</li>
                  <li>
                    Możliwość zakupu Ciężkiej Zbroi Strażnika w Obozie Bractwa
                  </li>
                  <li>Wsparcie Łowców Orków w walce w orkowym mieście</li>
                </ul>
              </div>

              {/* ═══════════════ MROCZNE TAJEMNICE 2.5 ═══════════════ */}
              <div id="mt25">
                <h2 className={styles.sectionTitle}>Mroczne Tajemnice 2.5</h2>
              </div>

              <div id="mt25-info">
                <h3 id="mt25-opis">O modyfikacji</h3>
                <p>
                  Mroczne Tajemnice 2.5 to projekt skupiający się na naprawie
                  błędów oraz rozwoju istniejących elementów gry. Głównym celem
                  jest usunięcie jak największej liczby bugów, poprawa balansu
                  rozgrywki i ekonomii, a także lekkie rozwinięcie fabuły z
                  myślą o możliwości kontynuacji w Nocy Kruka.
                </p>
                <p>
                  Modyfikacja wprowadza kilka dodatkowych wątków pobocznych oraz
                  drobnych smaczków fabularnych, które wzbogacają świat gry i
                  nadają mu większej głębi. Całość koncentruje się przede
                  wszystkim na balansie, poprawkach i dopracowaniu szczegółów —
                  dzięki czemu rozgrywka staje się bardziej płynna, przyjemna i
                  pozbawiona irytujących problemów technicznych, bez nadmiernego
                  dodawania nowych mechanik.
                </p>
                <p>
                  Wersja 2.5 bazuje na Mrocznych Tajemnicach 2.02 od The
                  PoziomkaZ i nie wymaga osobnej instalacji oryginalnych MT.
                </p>

                <h3 id="mt25-glowne">Główne zmiany</h3>
                <ul>
                  <li>
                    Jeden poziom trudności, bazujący na średnim z wersji 2.02.
                  </li>
                  <li>Poprawa jak największej liczby błędów.</li>
                  <li>
                    Zapewnienie, aby gracz nie zablokował sobie rozgrywki i mógł
                    bez problemów wykonać wszystkie zadania.
                  </li>
                  <li>Balans broni i ekonomii.</li>
                  <li>
                    Przebudowany system obrażeń — bronie dystansowe zadają
                    dodatkowe obrażenia od zręczności, a czary dodatkowe
                    obrażenia od nowego atrybutu magicznego.
                  </li>
                  <li>Automatyczne rozliczanie rudy w trakcie handlu.</li>
                  <li>
                    Opcjonalne ograniczenie handlu — handlarze skupują tylko
                    konkretne towary.
                  </li>
                  <li>
                    Stały koszt punktów nauki przy rozwoju postaci — gracz nie
                    musi odkładać bonusów na później.
                  </li>
                  <li>
                    Lekki rozwój fabularny skupiony na dodaniu smaczków do gry i
                    przygotowaniu pod możliwą kontynuację w Gothic II.
                  </li>
                  <li>
                    Nowy system kradzieży kieszonkowej bazujący na rozwiązaniu z
                    Gothic II.
                  </li>
                  <li>Wiele mniejszych poprawek i zmian.</li>
                </ul>

                <h3 id="mt25-251">Zmiany w wersji 2.5.1</h3>
                <ul>
                  <li>
                    Całkowicie przebudowana arena w Starym Obozie — nowa
                    mechanika walk i lepsza czytelność starć.
                  </li>
                  <li>
                    Menu craftingu usprawniające proces wytwarzania broni i
                    zarządzanie kowalstwem.
                  </li>
                  <li>
                    Alchemia — możliwość warzenia stałych eliksirów i rozwijania
                    postaci poprzez mikstury.
                  </li>
                  <li>
                    Umiejętność regeneracji many, pozwalająca na bardziej
                    dynamiczną rozgrywkę magiem.
                  </li>
                  <li>
                    Kilka nowych zadań rozłożonych na kolejne rozdziały gry.
                  </li>
                  <li>Ułatwione dołączenie do obozu Sekty.</li>
                  <li>
                    Możliwość awansu w obozach jeszcze przed dołączeniem do
                    Strażników Kopalni.
                  </li>
                </ul>

                <h3 id="mt25-252">Zmiany w wersji 2.5.2</h3>
                <p>
                  Mroczne Tajemnice 2.5.2 już dostępne!{" "}
                  <strong>Co nowego w aktualizacji?</strong>
                </p>
                <ul>
                  <li>
                    <strong>Nowy świat:</strong> Dolina Uriziela z oryginalną
                    ścieżką dźwiękową.
                  </li>
                  <li>
                    <strong>Rebalans magii:</strong> cztery odrębne ścieżki z
                    nowymi czarami.
                  </li>
                  <li>
                    <strong>Biżuteria:</strong> całkowity rebalans amuletów i
                    pierścieni oraz nowa umiejętność – jubilerstwo.
                  </li>
                  <li>
                    Wiele nowych kosturów (stanowiących specyficzny typ broni
                    dwuręcznej) oraz możliwość przekształcenia Uriziela w kostur.
                  </li>
                  <li>Zmieniona walka ze Śniącym.</li>
                  <li>
                    Zmiany w systemie obrażeń minimalnych oraz w reakcjach
                    przeciwników na ciosy gracza.
                  </li>
                  <li>Częściowy dubbing nowych zadań i postaci.</li>
                  <li>
                    Kilka nowych zadań, poprawki animacji i naprawa wielu
                    zgłoszonych błędów.
                  </li>
                </ul>
                <p>
                  <strong>Dodatkowo w modyfikacji znajdziemy:</strong>
                </p>
                <ul>
                  <li>
                    <strong>G1BetterInventory</strong> – usprawniony ekwipunek
                    autorstwa fyryNy.
                  </li>
                  <li>
                    <strong>G1Fixes</strong> – poprawki do G1 autorstwa fyryNy.
                  </li>
                  <li>
                    <strong>IAI</strong> – eksperymentalny plugin poprawiający
                    zachowanie wrogów w walce.
                  </li>
                  <li>
                    <strong>Usprawnioną kradzież kieszonkową</strong> – możliwość
                    okradania postaci bez wchodzenia z nimi w dialog.
                  </li>
                </ul>
              </div>

              {/* ═══════════════ SUBMOD: DZIEWICE WYGINĘŁY ═══════════════ */}
              <div id="dw">
                <h2 className={styles.sectionTitle}>
                  Submod: Dziewice Wyginęły
                </h2>
              </div>

              <div id="dw-opis">
                <h3>O submodzie</h3>
                <p>
                  <strong>Dziewice Wyginęły</strong> to submod do Mrocznych
                  Tajemnic autorstwa <strong>Graveir</strong>a. Modyfikacja
                  opiera się na skryptach normalnego poziomu trudności Mrocznych
                  Tajemnic i wymaga zainstalowanego moda bazowego do działania.
                  Zmiany mają charakter głównie skryptowy — wprowadzają szereg
                  ułatwień, nowych przepisów, questów oraz modyfikacji balansu,
                  które urozmaicają rozgrywkę. Submod działa wyłącznie z
                  oryginalnymi Mrocznymi Tajemnicami i nie jest kompatybilny z
                  wersją 2.5.
                </p>
              </div>

              <div id="dw-zmiany">
                <h3>Lista zmian</h3>
                <ul>
                  <li>
                    9 nowych przepisów (2 związane z gotowaniem, 7 z ważeniem)
                  </li>
                  <li>Zwiększone ceny niektórych „śmieci" (typu talerz)</li>
                  <li>Monety mają teraz wartość 1 bryłki rudy</li>
                  <li>Niektóre produkty spożywcze otrzymały zwiększone ceny</li>
                  <li>
                    Przerobiony miecz 1-ręczny (210 obrażeń — dodatkowo zamraża
                    przy każdym trafieniu)
                  </li>
                  <li>
                    Przerobiona zbroja (druga z najlepszych w grze — zaraz za
                    oryginalną zbroją Sheer'Gara)
                  </li>
                  <li>Wrzód jako towarzysz (przydatne na początku)</li>
                  <li>Działające premie broni</li>
                  <li>
                    Przedmioty potrzebne do niektórych przepisów można kupić u
                    Keretha (nigdy się nie kończą)
                  </li>
                  <li>
                    Wybór premii na starcie gry (siła, zręczność lub mana)
                  </li>
                  <li>
                    Po dołączeniu do sekty zostajemy ogoleni i otrzymujemy
                    tatuaże na ciele
                  </li>
                  <li>
                    Kryształ przemiany w Orka-Elitę dostępny również przy drodze
                    Beliara (po zabiciu Uriziela)
                  </li>
                  <li>
                    Większość broni otrzymała obniżkę wartości (żadna broń nie
                    przekracza 10k)
                  </li>
                  <li>
                    Najsłabsze bronie (typu kilof) otrzymały lekkie zwiększenie
                    wartości przy sprzedaży
                  </li>
                  <li>20 PN co poziom</li>
                  <li>
                    Magiczny worek wzorowany na skórzanym mieszku — każde użycie
                    kosztuje 250 rudy i dodaje losowy składnik: ogniocierń,
                    serafis, krucze ziele, orkowe ziele, mięso chrząszcza, 3
                    bryłki rudy lub ciernistą paproć
                  </li>
                  <li>
                    Warzenie mikstur u Cor Caloma (Esencja zdrowia i many —
                    tylko przy dołączeniu w 1 rozdziale do Bractwa)
                  </li>
                  <li>Możliwość zostania Guru</li>
                  <li>11 questów (2 tylko dla Guru, 1 dla Strażnika)</li>
                  <li>
                    W 4 rozdziale możliwość dołączenia do Najemników lub Bractwa
                    (będąc członkiem Obozu przed Kopalnią)
                  </li>
                  <li>
                    Dodany hełm (parametry czynią z niego najlepszy hełm w grze)
                  </li>
                  <li>
                    Dwukrotnie zwiększone koszty tworzenia eliksirów nauki
                    (eliksir za 40k rudy zamieniony na eliksir dający 30 PN za
                    60k)
                  </li>
                  <li>Sheer'Gar i Anghar uczą walki bronią do 100%</li>
                  <li>Niektóre postacie nie atakują już w trakcie dialogu</li>
                  <li>
                    Mniej mikstur i bryłek rudy do zdobycia na starcie gry
                  </li>
                  <li>Broń od Servina otrzymała buff do obrażeń</li>
                </ul>
              </div>

              {/* ═══════════════ ŹRÓDŁA ═══════════════ */}
              <div id="zrodla">
                <h2 className={styles.sectionTitle}>Źródła</h2>
                <ul>
                  <li>
                    <a
                      href="https://tawerna-gothic.pl/modyfikacje"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Tawerna Gothic — Modyfikacje
                    </a>
                  </li>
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
