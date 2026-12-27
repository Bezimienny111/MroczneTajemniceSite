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

export default function PozostalePostacie() {
  const sections = [
    { id: "drak", label: "Drak" },
    { id: "bandyci", label: "Bandyci" },
    { id: "quentin", label: "Quentin", indent: true },
    { id: "kosa", label: "Kosa", indent: true },
    { id: "chrzaszczu", label: "Chrząszczu", indent: true },
    { id: "arena", label: "Wojownicy Areny" },
    { id: "skrzypek", label: "Skrzypek", indent: true },
    { id: "bronn", label: "Bronn", indent: true },
    { id: "psycho", label: "Psycho", indent: true },
    { id: "beowulf", label: "Beowulf", indent: true },
    { id: "morhtgnar", label: "Morht'Gnar", indent: true },
    { id: "eremita", label: "Eremita" },
    { id: "alchemik", label: "Alchemik" },
    { id: "argorn", label: "Argorn" },
    { id: "zenthar", label: "Wredny Mag - Diego'mir" },
    { id: "smok-ozywieniec", label: "Smok-ożywieniec" },
    { id: "kortharg", label: "Ork-renegat Kortharg" },
    { id: "akolita", label: "Akolita" },
    { id: "angela", label: "Angelina" },
    { id: "vezok", label: "Vezok" },
    { id: "letor", label: "Letor" },
    { id: "punek", label: "Punek" },
    { id: "unan", label: "Unan" },
    { id: "malt", label: "Malt" },
    { id: "mathev", label: "Mathev" },
    { id: "delph", label: "Delph" },
    { id: "paweu", label: "Paweu" },
    { id: "gestath", label: "Gestath" },
    { id: "dominic", label: "Dominic" },
    { id: "lou", label: "Lou" },
    { id: "kosiarz", label: "Kosiarz" },
    { id: "happy", label: "Happy" },
    { id: "rhobertus", label: "Rhobertus" },
    { id: "ditom", label: "Ditom" },
    { id: "wogor", label: "Wogor" },
    { id: "dbruce", label: "D'Bruce" },
    { id: "gwardia", label: "Gwardia Króla Rhobara" },
    { id: "kira", label: "Kira", indent: true },
    { id: "kroll", label: "Kroll", indent: true },
    { id: "volar", label: "Volar", indent: true },
    { id: "rost", label: "Rost", indent: true },
    { id: "lord-korthagor", label: "Lord Korthagor" },
  ];

  const { activeId, handleTocClick } = useTocHighlight(sections);

  return (
    <Layout
      title="Pozostałe postacie z MT"
      description="Pozostałe postacie z Mrocznych Tajemnic"
    >
      <div className={styles.pageWrapper}>
        <div className={styles.container}>
          <h1 className={styles.title}>Pozostałe postacie z MT</h1>
          <p className={styles.subtitle}>
            Inne postacie w Mrocznych Tajemnicach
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
              {/* ===== DRAK ===== */}
              <CharacterCard
                id="drak"
                name="Drak"
                role="Łowca Nagród — Tajemniczy łowca nagród na usługach Gomeza"
              >
                <p>
                  Drak to postać owiana tajemnicą — przy pierwszym spotkaniu
                  odmawia jakiejkolwiek rozmowy, ostrzegając zimno:
                </p>

                <Quote>
                  <p>
                    „Nie powinno cię to interesować. Ciekawość takich ludzi jak
                    ty zazwyczaj kończy się śmiercią."
                  </p>
                </Quote>

                <p>
                  Dopiero po zdobyciu reputacji u Gomeza, Drak uchyla rąbka
                  swoich tajemnic. Okazuje się być słynnym łowcą nagród — jednym
                  z najlepszych w swoim fachu:
                </p>

                <Quote>
                  <p>
                    „Nie powinno cię to interesować, jednakże uraczę cię tą
                    wiedzą, gdyż Gomez ceni sobie twoje usługi. Jestem łowcą
                    nagród zwanym Drak."
                  </p>
                </Quote>

                <p>
                  Drak jest filozofem wśród zabójców — mówi mało, ale każde jego
                  zdanie niesie wagę:
                </p>

                <Quote>
                  <p>„Lepiej jest myśleć, niż mówić."</p>
                </Quote>

                <p>
                  Do Kolonii trafił przez przypadek — eskortował skazańców,
                  jeden uciekł, Drak ruszył w pogoń i wpadł za barierę:
                </p>

                <Quote>
                  <p>
                    „Gubernator tutejszego miasta zapłacił mi, bym odeskortował
                    do Kolonii wraz ze strażnikami kilku skazańców."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Dogoniłem go na tyle, że wystarczyło skoczyć, by drania
                    złapać. A wtedy... Powiem, że to było nader wysokie
                    wzniesienie i gdyby nie drzewa rosnące u podnóża skał,
                    zginąłbym na miejscu."
                  </p>
                </Quote>

                <p>
                  Uciekinier zginął przy upadku, a Drak — z 3000 punktami życia,
                  siłą 300 i unikalną zbroją — okazał się zbyt twardy, by umrzeć
                  od takiego drobiazgu. W Kolonii pracuje jako ochroniarz
                  Gomeza, nosi gildię GIL_GRD (nie DMB jak reszta garnizonu), co
                  podkreśla jego odrębność.
                </p>

                <p>
                  Ci, którzy dostatecznie zdenerwują Gomeza, mogą się przekonać,
                  że Drak traktuje swoją pracę śmiertelnie poważnie:
                </p>

                <Quote>
                  <p>
                    „Przykro mi, ale mam zasadę, że jeśli biorę robotę, to
                    wykonuję ją do końca. Nie chcę, by moja reputacja na tym
                    ucierpiała."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== BANDYCI — SEKCJA ===== */}
              <div id="bandyci">
                <h2 className={styles.sectionTitle}>Bandyci</h2>
              </div>

              {/* ===== QUENTIN ===== */}
              <CharacterCard
                id="quentin"
                name="Quentin"
                role="Przywódca Bandytów — Szef bandy, handlarz rudą magiczną"
              >
                <p>
                  Bezwzględny i wulgarny przywódca grupy bandytów, który nie zna
                  pojęcia lojalności ani słowa. Jego osobowość charakteryzuje
                  agresywność i pełna pogarda dla innych — nawet tych, którzy mu
                  służą.
                </p>

                <Quote>
                  <p>
                    „Co ty pierdolisz? Skąd się tu w ogóle wziąłeś gnojku?!"
                  </p>
                </Quote>

                <p>
                  Prowadzi lukratywny biznes z przemytnikami, handlując rudą
                  magiczną.
                </p>
              </CharacterCard>

              {/* ===== KOSA ===== */}
              <CharacterCard
                id="kosa"
                name="Kosa"
                role="Strażnik Obozu — Brutalny wartownik bandytów"
              >
                <p>
                  Agresywny i nieufny strażnik, który pilnuje wejścia do obozu
                  bandytów. Jego podejście do obcych jest jednoznaczne —
                  najpierw zabija, a dopiero później pyta.
                </p>

                <Quote>
                  <p>„Czego tu szukasz gnoju?!"</p>
                </Quote>

                <p>
                  Zna tajne hasło, które uwielbia, i tylko jego znajomość chroni
                  przybyszów przed natychmiastową śmiercią. Ma rozkaz od
                  Quentina, by nie ruszać nikogo przysłanego przez Przemytników,
                  ale z niechęcią przestrzega tego polecenia. Jego lojalność
                  wobec szefa jest czysto pragmatyczna.
                </p>
              </CharacterCard>

              {/* ===== CHRZĄSZCZU ===== */}
              <CharacterCard
                id="chrzaszczu"
                name="Chrząszczu"
                role="Nowy Przywódca — Samozwańczy przywódca bandytów po upadku Quentina (tylko w MT 2.5)"
              >
                <p>
                  Po śmierci Quentina przejmuje kontrolę nad bandą, okazując się
                  zupełnie innym typem przywódcy. W przeciwieństwie do swojego
                  brutalnego poprzednika, Chrząszczu jest pragmatyczny i
                  skupiony na przetrwaniu grupy.
                </p>

                <Quote>
                  <p>
                    „Jak się okazało, Quentin nie był zbyt lubiany wśród
                    bandytów. Chrząszczu, chyba nowy, samozwańczy przywódca,
                    chce żebym zaopatrzył ich w żywność."
                  </p>
                  <span className={styles.quoteNote}>— z dziennika gracza</span>
                </Quote>
              </CharacterCard>

              {/* ===== WOJOWNICY ARENY — SEKCJA ===== */}
              <div id="arena">
                <h2 className={styles.sectionTitle}>
                  Wojownicy Starożytnej Areny
                </h2>
              </div>

              {/* ===== SKRZYPEK ===== */}
              <CharacterCard
                id="skrzypek"
                name="Skrzypek"
                role="Strażnik Areny Smutku — Obserwator i kronikarz walk na Arenie Wiecznego Ognia"
              >
                <p>
                  Fascynat walk bojowych, który poświęcił życie obserwowaniu
                  pojedynków na starożytnej arenie. Jest jedyną osobą, która zna
                  historię tego miejsca — wie, że kiedyś nazywało się „Areną
                  Wiecznego Ognia" i było poświęcone ku chwale Innosa.
                </p>

                <Quote>
                  <p>„Walka daje wojownikom jedyne spełnienie."</p>
                </Quote>

                <p>
                  Jego osobowość to mieszanka cynika i romantyka — podziwia
                  odwagę wojowników, ale jednocześnie ostrzega przed
                  konsekwencjami walk na śmierć i życie. Po zakończeniu walk,
                  ujawnia się jego połączenie z siłami nadprzyrodzonymi —
                  zostaje opętany przez bóstwo, które wręcza nagrodę zwycięzcy.
                  Po tym doświadczeniu proponuje dołączenie do bohatera,
                  intryguje go bowiem jego „sprzeczna natura".
                </p>
              </CharacterCard>

              {/* ===== BRONN ===== */}
              <CharacterCard
                id="bronn"
                name="Bronn"
                role="Najemnik z Charakterem — Drugi przeciwnik na arenie, były najemnik"
              >
                <p>
                  Opryskliwy i agresywny wojownik, który „chwilowo pracuje na
                  własną rękę". Jego osobowość charakteryzuje się pogardą dla
                  słabszych i bezpośredniością w mowie.
                </p>

                <Quote>
                  <p>
                    „Szczególnie za takimi, którzy wtryniają swój nochal tam,
                    gdzie nie powinni."
                  </p>
                </Quote>

                <p>
                  Mimo brutalnej natury, ma pewien kodeks honorowy — odmawia
                  walki z przeciwnikami, których uważa za niegodnych wyzwania.
                  Jego złośliwość przejawia się w wulgarnych porównaniach i
                  groźbach, ale pod spodem czai się profesjonalny szermierz
                  świadomy swych umiejętności.
                </p>
              </CharacterCard>

              {/* ===== PSYCHO ===== */}
              <CharacterCard
                id="psycho"
                name="Psycho"
                role="Wojownik-Filozof w Szaleństwie — Najsłabszy wojownik na arenie, były Strażnik Świątynny"
              >
                <p>
                  Nieprzewidywalny wojownik w zbroi Strażnika Świątynnego,
                  którego umysł został zniszczony przez narkotyki i traumę. Jego
                  sposób mówienia to mieszanka filozoficznych sentencji i
                  kompletnego bełkotu.
                </p>

                <Quote>
                  <p>
                    „Słowa to tylko natrętne owady, które rozgniatam moim
                    wielkim butem."
                  </p>
                </Quote>

                <p>
                  Odrzuca swych dawnych braci, nazywając ich „słabymi" za
                  słuchanie „podszeptów krwiożerczego demona". Jego filozofia
                  życia sprowadza się do przekonania, że „miecz to życie, życie
                  to walka". „Zielony dym rozjaśnia umysł i zabija strach" —
                  najprawdopodobniej nadużywa bagiennego ziela, co tłumaczy jego
                  stan psychiczny.
                </p>
              </CharacterCard>

              {/* ===== BEOWULF ===== */}
              <CharacterCard
                id="beowulf"
                name="Beowulf"
                role="Upadły Lord Pogranicza — Trzeci przeciwnik na arenie, były możnowładca"
              >
                <p>
                  Niegdysiejszy „Lord Pogranicza na północ od Myrtany", który
                  trafił do Kolonii za lojalność wobec króla Rhobara, gdy ta
                  okazała się niewygodna dla dworzan.
                </p>

                <Quote>
                  <p>
                    „Nie tylko Lee trafił tu za lojalność wobec króla, co
                    niestety nie zawsze oznacza lojalność wobec korony."
                  </p>
                </Quote>

                <p>
                  Mimo upadku, zachował szlacheckie maniery i kodeks honorowy —
                  walczy tylko z przeciwnikami, których uzna za godnych.
                  Skrzypek opisuje go jako „jednego z najlepszych szermierzy w
                  całej Myrtanie" o „zimnym gniewie jak lód". Posiada tajemniczy
                  miecz o lodowych właściwościach, co czyni go wyjątkowo
                  niebezpiecznym przeciwnikiem. Ci, którzy zdobędą jego
                  zaufanie, dostąpią zaszczytu „tańca z lodem".
                </p>
              </CharacterCard>

              {/* ===== MORHT'GNAR ===== */}
              <CharacterCard
                id="morhtgnar"
                name="Morht'Gnar"
                role="Wojownik Krushaka — Ork-elita walczący na arenie"
              >
                <p>
                  Potężny orkowy wojownik występujący na arenie, który służy
                  Krushakowi. Jego osobowość to typowa mieszanka orkowej
                  krwiożerczości i fanatyzmu religijnego.
                </p>

                <Quote>
                  <p>„Moja przybyć wypić krew wrogów Krushak!"</p>
                </Quote>

                <p>
                  Ma wyostrzony węch na moc Innosa i potrafi „czuć smród boga
                  ognia" od bohatera.
                </p>
              </CharacterCard>

              {/* ===== EREMITA ===== */}
              <CharacterCard
                id="eremita"
                name="Eremita"
                role="Tajemniczy Poszukiwacz Pradawnej Potęgi — Pustelnik i sługa nieznanego Mistrza"
              >
                <p>
                  Dziwny starzec mieszkający w odległej jaskini, który wydaje
                  się opętany wizją „Pradawnej Potęgi ukrytej przed spojrzeniami
                  niegodnych śmiertelników". Jego osobowość balansuje między
                  mędrcem a szaleńcem — potrafi przepowiadać przyszłość i
                  wskrzesza z martwych strażników, ale jednocześnie wydaje się
                  żyć w świecie własnych wizji.
                </p>

                <Quote>
                  <p>
                    „Przybyłeś tu, żeby odnaleźć Pradawną Potęgę ukrytą przed
                    spojrzeniami niegodnych śmiertelników."
                  </p>
                </Quote>

                <p>
                  Jego przeszłość owiana jest tajemnicą — służy nieznajomemu
                  Mistrzowi, który „jest krwią z krwi Beliara". Po zebraniu
                  wszystkich Chromaninów, Eremita ujawnia swoją prawdziwą naturę
                  — przeobraża się w orkowego szamana i teleportuje do Wieży
                  Mgieł, gdzie strzeże swojego Pana jak wierny sługa.
                </p>
              </CharacterCard>

              {/* ===== ALCHEMIK ===== */}
              <CharacterCard
                id="alchemik"
                name="Alchemik"
                role="Pustelnik z Przeszłością — Alchemik-samotnik"
              >
                <p>
                  Starszy mężczyzna mieszkający w samotności na płaskowyżu nad
                  opuszczoną kopalnią. Ceni sobie „ciszę i samotność", ale jego
                  serce pozostało dobre — chętnie dzieli się wiedzą z tymi,
                  którzy okażą się godni zaufania.
                </p>

                <Quote>
                  <p>
                    „Kimś, kto sobie wysoko ceni ciszę i samotność. A ty jesteś
                    kimś, kto ten ład zakłóca."
                  </p>
                </Quote>

                <p>
                  Jego znajomość alchemii jest głęboka — zna tajemne właściwości
                  roślin, potrafi warzyć mikstury uzdrawiające i z pasją bada
                  nienaturalne fragmenty zwierząt. Mimo, że wycofał się ze
                  świata, wciąż praktykuje swoje rzemiosło.
                </p>
              </CharacterCard>

              {/* ===== ARGORN ===== */}
              <CharacterCard
                id="argorn"
                name="Argorn"
                role="Dawny Królewski Płatnerz — Kowal-samotnik, były królewski rzemieślnik"
              >
                <p>
                  Opryskliwy kowal mieszkający na odludziu niedaleko Nowego
                  Obozu. Jego charakterystyczna niecierpliwość i bezpośredniość
                  w mowie, skrywają bolesne wspomnienia z przeszłości.
                </p>

                <Quote>
                  <p>
                    „Byłem kiedyś królewskim płatnerzem. Niestety, nie wszystkim
                    królewskim przydupasom podobało się to, że król Rhobar
                    darzył takimi łaskami zwykłego kowala i wylądowałem tutaj."
                  </p>
                </Quote>

                <p>
                  Pomimo upadku z łask, nie stracił swoich umiejętności — wciąż
                  wykuwa doskonałe oręże i niechętnie dzieli się wiedzą na temat
                  kowalstwa. Ma układ z najemnikami Lee — oni dostarczają mu
                  żelazo i jedzenie, a on wykuwa dla nich broń. Mimo pozornej
                  twardości, jest „bogobojnym człowiekiem", co zdradza jego
                  głębsze wartości.
                </p>
              </CharacterCard>

              {/* ===== WREDNY MAG - DIEGO'MIR ===== */}
              <CharacterCard
                id="zenthar"
                name="Wredny Mag - Diego'mir"
                role="Nekromanta Beliara — Czarnoksiężnik, wróg Eli'Ne"
              >
                <p>
                  Zagadkowy Nekromanta, który ujawnia się dopiero po wykonaniu
                  zadania od Eli'Ne. Jego rozmowa jest krótka, ale zdradza
                  naturę potężnego sługi ciemności.
                </p>

                <Quote>
                  <p>
                    „Skoro chcesz zdychać za tę dziwkę, to nie mam nic
                    przeciwko... Znowu wypiję ciepłą krew..."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== SMOK-OŻYWIENIEC ===== */}
              <CharacterCard
                id="smok-ozywieniec"
                name="Smok-ożywieniec"
                role="Potężny i inteligentny nieumarły smok"
              >
                <p>
                  Potężny i inteligentny nieumarły smok, który początkowo myli
                  bohatera z Xardasem. Jego osobowość to mieszanka żądzy, złości
                  i bezwzględnej lojalności wobec Beliara.
                </p>

                <Quote>
                  <p>
                    „Przybyłem tu, aby ukarać zdrajcę, Xardasa, który ośmielił
                    się drwić z mojego Pana."
                  </p>
                </Quote>

                <p>
                  Bestia ta posiada głęboką wiedzę o sprawach bogów — wie o
                  Tronie Dusz i próbie Xardasa sięgnięcia po „boską władzę".
                  Mimo, że jest sługą ciemności — zachowuje pewien szacunek dla
                  siły przeciwnika i jego ducha walki.
                </p>
              </CharacterCard>

              {/* ===== ORK-RENEGAT KORTHARG ===== */}
              <CharacterCard
                id="kortharg"
                name="Ork-renegat Kortharg"
                role="Orkowy Buntownik — Ork buntownik przeciwko Krushakowi"
              >
                <p>
                  Ork o nietypowej dla swej rasy honorowej naturze, który
                  „sprzeciwił się" gdy kapłani kazali mu składać hołd
                  Krushakowi. Jego przyjaciel — Ur-Shak, ostrzegł go, że
                  „Krushak być zły demon".
                </p>

                <Quote>
                  <p>
                    „Krushak być pomiot. Moja sprzeciwić się i moja zostać
                    zamknięta."
                  </p>
                </Quote>

                <p>
                  Uważa siebie za „Wojownika" i hańbi się tym, że musiał
                  pozostać przy życiu, zamiast „umrzeć w walce". Z wdzięczności
                  za uwolnienie przyłącza się do bohatera — mimo, że oznacza to
                  walkę przeciwko własnej rasie.
                </p>
              </CharacterCard>

              {/* ===== AKOLITA ===== */}
              <CharacterCard
                id="akolita"
                name="Akolita"
                role="Posłaniec Uriziela — Czarny Akolita, sługa mistrza ciemności"
              >
                <p>
                  Arogancki i bezwzględny sługa ciemności, który dowodzi atakiem
                  na świątynię Pradawnych. Jego pewność siebie i pogarda dla
                  przeciwników jest charakterystyczna.
                </p>

                <Quote>
                  <p>
                    „Mój Mistrz już pokonał tego aroganckiego dupka Ken'Udza. I
                    pomyśleć tylko, że ten potężny przywódca Pradawnych tak
                    łatwo poddał się woli mojego Mistrza."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== ANGELINA ===== */}
              <CharacterCard id="angela" name="Angelina" role="Owca">
                <p>
                  Tajemnicza owca o niezwykłych zdolnościach komunikacyjnych.
                  Jej obecność jest zagadkowa — może to być metamorfoza, klątwa,
                  lub efekt eksperymentu magicznego.
                </p>

                <Quote>
                  <p>„Beee, beeee...."</p>
                </Quote>

                <p>
                  Postać ta jest związana z questem Melkora i prawdopodobnie
                  skrywa jakąś większą tajemnicę.
                </p>
              </CharacterCard>

              {/* ===== VEZOK ===== */}
              <CharacterCard
                id="vezok"
                name="Vezok"
                role="Kupiec (tylko w Mroczne Tajemnice 2.5)"
              >
                <p>
                  Vezok przedstawia się jako kupiec z Myrtany — skazany na
                  zsyłkę do kolonii za domniemany handel z wrogami królestwa.
                </p>

                <Quote>
                  <p>
                    „Oskarżyli mnie o handel z wrogami królestwa. Kompletna
                    bzdura! Po prostu miałem nieszczęście handlować z
                    niewłaściwymi ludźmi."
                  </p>
                </Quote>

                <p>
                  Na pytanie, czy rzeczywiście handlował z wrogami, odpowiada z
                  typową dla kupca wymijalnością:
                </p>

                <Quote>
                  <p>
                    „Handel to handel. Nie sprawdzałem pochodzenia każdej
                    monety, ani do kogo trafiał mój towar. Ale sędziego to nie
                    interesowało."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== LETOR ===== */}
              <CharacterCard
                id="letor"
                name="Letor"
                role="Złodziej (tylko w Mroczne Tajemnice 2.5)"
              >
                <p>
                  Letor pochodzi z ciemnych zaułków Khorinis — z zawodu
                  złodziej, który parał się okradaniem bogatych kupców. Do
                  Kolonii trafił za próbę okradzenia domu sędziego:
                </p>

                <Quote>
                  <p>
                    „To była głupia sprawa. Próbowałem okraść rezydencję jednego
                    z możnych. Okazało się, że to dom sędziego."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Jego osobista straż złapała mnie na gorącym uczynku. Mam
                    szczęście, że nie obcięli mi rąk."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== PUNEK ===== */}
              <CharacterCard
                id="punek"
                name="Punek"
                role="Myśliwy, mąż Unan (tylko w Mroczne Tajemnice 2.5)"
              >
                <p>
                  Punek jest pewnym siebie myśliwym z Khorinis, który przybywa
                  do Kolonii razem z żoną. Sprawia wrażenie doświadczonego i
                  kompetentnego łowcy, choć sam bohater ma pewne wątpliwości co
                  do prawdziwości ich historii:
                </p>

                <Quote>
                  <p>
                    „Obok Ratforda i Draxa spotkałem parę myśliwych, Unan i
                    Punka. (...) Podobnież pochodzą z poza bariery, ale ich
                    historia... Wydaje mi się naciągana."
                  </p>
                  <span className={styles.quoteNote}>— z dziennika gracza</span>
                </Quote>

                <p>
                  Punek jest typem lidera — to on prowadzi parę przez dzicz i
                  organizuje polowania. Ma jednak silną tendencję do
                  nadopiekuńczości wobec Unan, co bywa źródłem napięć między
                  nimi.
                </p>

                <p>
                  Jako myśliwy, pracował wcześniej dla alchemików w Khorinis:
                </p>

                <Quote source="Unan">
                  <p>
                    „Pracowaliśmy dużo dla alchemików w mieście, sporo nas
                    nauczyli."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== UNAN ===== */}
              <CharacterCard
                id="unan"
                name="Unan"
                role="Łuczniczka, żona Punka (tylko w Mroczne Tajemnice 2.5)"
              >
                <p>
                  Unan jest niezwykle niezależną kobietą oraz łuczniczką o
                  silnym charakterze. Podczas pierwszego spotkania jest ciepła i
                  otwarta:
                </p>

                <Quote>
                  <p>
                    „Cześć, dobrze zobaczyć tu nową twarz, która wygląda na
                    przyjazną. Nazywam się Unan, a to mój mąż, Punek."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== MALT ===== */}
              <CharacterCard
                id="malt"
                name="Malt"
                role="Królewski strażnik w tajnej misji (tylko w Mroczne Tajemnice 2.5)"
              >
                <p>
                  Malt to doświadczony strażnik króla Rhobara, znaleziony na
                  skraju życia — ranny i zagłodzony na obrzeżach Kolonii. Mimo
                  desperackiego stanu, nie traci dumy:
                </p>

                <Quote>
                  <p>
                    „Nie jesteś halucynacją z chłodu i niedożywienia, prawda?
                    Wybacz, ale jak tak dalej pójdzie, to tu zdechnę — to
                    pewne."
                  </p>
                </Quote>

                <p>
                  Prowokowany o swoje potrzeby, zaskakuje niespodziewanym
                  gustem:
                </p>

                <Quote>
                  <p>
                    „Marzy mi się bochen chleba. I trochę szynki. Do tego ser,
                    może jakaś zupa albo potrawka... I winogrona. Tak...
                    chciałbym jeszcze choć raz ich skosztować."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== MATHEV ===== */}
              <CharacterCard
                id="mathev"
                name="Mathev"
                role="Paladyn Innosa w tajnej misji (tylko w Mroczne Tajemnice 2.5)"
              >
                <p>
                  Mathev to paladyn w służbie Innosa, oddelegowany przez
                  najwyższą radę Magów Ognia do kolonii w celu wymierzenia
                  sprawiedliwości byłemu paladynowi. Spotykany w trakcie walki z
                  bandytami, przedstawia się wprost:
                </p>

                <Quote>
                  <p>
                    „Jestem Mathev, Paladyn w służbie Innosa. Oddelegowano mnie
                    do pomocy najwyższej radzie Magów Ognia z klasztoru na
                    Khorinis."
                  </p>
                </Quote>

                <p>
                  Jego misja dotyczy Delpha — byłego paladyna i mordercy,
                  skazanego na zsyłkę do kolonii.
                </p>
              </CharacterCard>

              {/* ===== DELPH ===== */}
              <CharacterCard
                id="delph"
                name="Delph"
                role="Strażnik targowiska (tylko w Mroczne Tajemnice 2.5)"
              >
                <p>
                  Delph w Kolonii funkcjonuje pod przykrywką strażnika
                  targowiska w Starym Obozie. Na co dzień sprawia wrażenie
                  profesjonalnego, choć sarkastycznego ochroniarza:
                </p>

                <Quote>
                  <p>
                    „Możesz mi mówić Delph. Odpowiadam za logistykę
                    bezpieczeństwa na tym targowisku."
                  </p>
                </Quote>

                <Quote>
                  <p>„Proszę więc, nie zasłaniaj mi widoku."</p>
                </Quote>
              </CharacterCard>

              {/* ===== PAWEU ===== */}
              <CharacterCard
                id="paweu"
                name="Paweu"
                role="Kompan Delpha, strażnik (tylko w Mroczne Tajemnice 2.5)"
              >
                <p>
                  Paweu pełni funkcję strażnika w Starym Obozie, pilnując
                  porządku na targowisku razem z Delphem. Na co dzień sprawia
                  wrażenie typowego, oschłego wartownika:
                </p>

                <Quote>
                  <p>
                    „Jestem Paweu. Dbam tu o porządek razem z Delphem. I przy
                    okazji pilnuję, aby Dexter i Fisk nie narobili bałaganu z
                    towarami dla Wyzyska."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „A zresztą, czego tu się tak rozglądasz, co? Nie masz nic do
                    roboty? Spadaj!"
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== GESTATH ===== */}
              <CharacterCard
                id="gestath"
                name="Gestath"
                role="Myśliwy / łowca (tylko w Mroczne Tajemnice 2.5)"
              >
                <p>
                  Gestath jest myśliwym i jednym ze Szkodników — człowiekiem
                  niewielu słów, który ceni działanie nad gadaninę:
                </p>

                <Quote>
                  <p>„Myśliwym. Nazywam się Gestath. Potrzebujesz czegoś?"</p>
                </Quote>

                <p>
                  Poluje wspólnie z Aidanem, dostarczając zaopatrzenie dla
                  obozu:
                </p>

                <Quote>
                  <p>
                    „Z reguły wraz z Aidanem dostarczamy wszystko, co potrzebne
                    dla ludzi z naszego obozu."
                  </p>
                </Quote>

                <p>Gestath nie traci czasu na nowicjuszy:</p>

                <Quote>
                  <p>
                    „Wybacz, ale nie będę uczył żółtodziobów. Zapytaj Aidana —
                    niech on na tobie zarabia."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== DOMINIC ===== */}
              <CharacterCard
                id="dominic"
                name="Dominic"
                role="Handlarz przedmiotami magicznymi / druid (tylko w Mroczne Tajemnice 2.5)"
              >
                <p>
                  Dominic to tajemniczy handlarz, który sprzedaje mikstury i
                  przedmioty magiczne w okolicy areny w Starym Obozie. Na
                  pierwszy rzut oka wygląda na zwykłego kupca:
                </p>

                <Quote>
                  <p>
                    „Handluję różnymi przedmiotami magicznymi, które sam
                    wytworzyłem, bądź zakupiłem u różnych alchemików z kolonii."
                  </p>
                </Quote>

                <p>Nosi nietypowy pancerz druida, o którym niechętnie mówi:</p>

                <Quote>
                  <p>
                    „Mój pancerz to już moja sprawa, może kiedyś zdecyduję ci
                    się o nim opowiedzieć."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== LOU ===== */}
              <CharacterCard
                id="lou"
                name="Lou"
                role="Bimbrownik / kopacz (tylko w Mroczne Tajemnice 2.5)"
              >
                <p>
                  Lou to kopacz w Starym Obozie, który z nieskrywaną dumą mówi o
                  swoim prawdziwym powołaniu — wytwarzaniu alkoholu. Jest
                  bimbrownikiem z Khorinis:
                </p>

                <Quote>
                  <p>
                    „Żeby zrobić z niej dobry alkohol, a co myślałeś? Jestem
                    bimbrownikiem."
                  </p>
                </Quote>

                <p>
                  Lou gardzi piwem, które jest standardowym napojem w Kolonii:
                </p>

                <Quote>
                  <p>
                    „Wszyscy w kolonii piją to durne piwo. Ja nie jestem żadnym
                    piwowarem!"
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== KOSIARZ ===== */}
              <CharacterCard
                id="kosiarz"
                name="Kosiarz"
                role="Szkodnik — zwiadowca Nowego Obozu (tylko w Mroczne Tajemnice 2.5)"
              >
                <p>
                  Kosiarz jest jednym z ludzi Laresa — Szkodnikiem operującym w
                  pobliżu Starego Obozu, którego strażnicy nie wpuszczają za
                  bramy. Spotykany na drodze do obozu, od razu proponuje
                  współpracę:
                </p>

                <Quote>
                  <p>
                    „Nazywam się Kosiarz. Jestem jednym z ludzi Laresa. A ty,
                    jak widzę, jesteś nowy w kolonii."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Ci durni strażnicy nie chcą mnie wpuścić do obozu, a mam
                    tam małą robótkę do wykonania."
                  </p>
                </Quote>

                <p>
                  Kosiarz zbiera informacje o ludziach z obozów — interesują go
                  losy Neka, Świstaka, Dextera i Mordraga.
                </p>
              </CharacterCard>

              {/* ===== HAPPY ===== */}
              <CharacterCard
                id="happy"
                name="Happy"
                role="Zielarka / wiedźma (tylko w Mroczne Tajemnice 2.5)"
              >
                <p>
                  Happy mieszka samotnie w ukrytej chacie na obrzeżach Kolonii —
                  przedstawia się jako zielarka zajmująca się uprawą roślin i
                  leczeniem. Pierwsze spotkanie z nią jest pełne zaskoczenia:
                </p>

                <Quote>
                  <p>„Zaraz! Co... Skąd ty tutaj?"</p>
                </Quote>

                <p>Na pytania o siebie odpowiada z wahaniem:</p>

                <Quote>
                  <p>
                    „Ja jestem... zielarką. Tak, zajmuję się uprawą roślin i
                    leczeniem."
                  </p>
                </Quote>

                <p>
                  Happy posiada specyficzne poczucie humoru i dystans do
                  mężczyzn:
                </p>

                <Quote>
                  <p>
                    „Nie sądzę, abyś miał ochotę tańczyć nago dookoła ogniska w
                    czasie pełni Księżyca."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Mężczyźni... Nawet żartu nie są w stanie wyczuć, jak im
                    krew zaczyna odpływać do..."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== RHOBERTUS ===== */}
              <CharacterCard
                id="rhobertus"
                name="Rhobertus"
                role="Nekromanta / badacz magicznej energii (tylko w Mroczne Tajemnice 2.5)"
              >
                <p>
                  Rhobertus pojawia się w Kolonii w sposób dość spektakularny —
                  teleportuje się prosto przed nosem bohatera, najwyraźniej
                  wbrew własnej woli:
                </p>

                <Quote>
                  <p>
                    „Niech to Beliar wszystko pochłonie... Zaraz, a ty to kto?"
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Zresztą, to bez znaczenia. I tak jestem tu teraz
                    uwięziony."
                  </p>
                </Quote>

                <p>
                  Rhobertus to nekromanta z Khorinis, który badał magiczne
                  właściwości rudy z Górniczej Doliny. Źle obliczył siłę
                  zawirowań magicznych i zamiast bezpiecznie przenieść się w
                  okolice placu wymian, wylądował po wewnętrznej stronie
                  bariery:
                </p>

                <Quote>
                  <p>
                    „Nie doceniłem jednak tych zawirowań. I zamiast bezpiecznie
                    przenieść się w okolice placu wymian po zewnętrznej stronie
                    bariery, wylądowałem przed tobą..."
                  </p>
                </Quote>

                <p>
                  Mimo mrocznego tytułu, Rhobertus dystansuje się od Beliara:
                </p>

                <Quote>
                  <p>
                    „Nazywam się Rhobertus, jestem nekromantą. Co nie znaczy, że
                    musisz się mnie obawiać."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Mimo, że korzystam z mocy Beliara, niezbyt mi po drodze z
                    jego wizją świata."
                  </p>
                </Quote>

                <p>
                  Rhobertus jest pragmatyczny i arogancki — od razu oczekuje
                  posłuszeństwa, oferując w zamian cenne umiejętności. Daje
                  bohaterowi kryształ do zbierania energii magicznej z miejsc
                  mocy rozsianych po Kolonii, a w zamian oferuje naukę magii.
                  Osiedla się w Wieży Mgieł, prowadząc stamtąd swoje badania.
                </p>
              </CharacterCard>

              {/* ===== DITOM ===== */}
              <CharacterCard
                id="ditom"
                name="Ditom"
                role="Władca Goblinów (tylko w Mroczne Tajemnice 2.5)"
              >
                <p>
                  Ditom to wyjątkowo potężny goblin — znacznie większy i
                  silniejszy od swoich pobratymców. Jako władca goblinów,
                  dzierży legendarną broń znaną jako Prastary Ogur Prawdy —
                  drewniany oręż w kształcie ogórka, który podobno daje
                  nieograniczoną władzę goblinowi, lecz dziwna magia nie pozwala
                  go używać ludziom.
                </p>

                <Quote>
                  <p>„To broń samego przywódcy goblinów!"</p>
                </Quote>

                <Quote>
                  <p>
                    „Prastary Ogur Prawdy, dający nieograniczoną władzę
                    goblinowi."
                  </p>
                </Quote>

                <Quote>
                  <p>„Dziwna magia nie pozwala go używać ludziom."</p>
                </Quote>

                <p>
                  Ditom jest największym wyzwaniem wśród goblinów w Kolonii — z
                  1000 punktami życia i 300 siły, stanowi groźnego przeciwnika.
                  Reszta goblinów-wojowników drży przed nim, a on sam rządzi
                  swoim królestwem niepodzielnie.
                </p>
              </CharacterCard>

              {/* ===== WOGOR ===== */}
              <CharacterCard
                id="wogor"
                name="Wogor"
                role="Przywódca grupy bandytów (tylko w Mroczne Tajemnice 2.5)"
              >
                <p>
                  Wogor to bezpośredni, agresywny i nieufny bandyta o mocnym
                  ego. Przywódca niewielkiej bandy stacjonującej w obozie
                  niedaleko górskiej fortecy. Jego pierwsze słowa do
                  nieznajomych są zazwyczaj lekceważące lub wrogo brzmiące:
                </p>

                <Quote>
                  <p>
                    „Tak naprawdę, to nikim ważnym. Znudziło nam się
                    nadstawianie karku dla Laresa i zaczęliśmy życie na własny
                    rachunek."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Nawet nie pytaj, czy znajdzie się dla ciebie jakaś robota -
                    aktualnie odpoczywamy po ostatniej akcji."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== D'BRUCE ===== */}
              <CharacterCard
                id="dbruce"
                name="D'Bruce"
                role="Najwierniejszy Sługa Beliara"
              >
                <p>
                  D'Bruce to niezwykle tajemnicza i niebezpieczna postać.
                  Przebywa na terytorium orków — nieopodal ścieżki do wieży
                  Xardasa. Dysponuje wiedzą, której żaden zwykły śmiertelnik nie
                  powinien posiadać. Przy pierwszym spotkaniu daje jasno do
                  zrozumienia, że nie toleruje ciekawskich:
                </p>

                <Quote>
                  <p>„Spadaj stąd nędzna istoto."</p>
                </Quote>

                <p>
                  D'Bruce wie o wydarzeniach w Kolonii znacznie więcej, niż
                  powinien. Wie, z kim bohater rozmawiał i po co zmierza do
                  starej wieży Xardasa:
                </p>

                <Quote>
                  <p>„Widzę, że rozmawiałeś z tym szczurem Xardasem."</p>
                </Quote>

                <p>
                  Jego stosunek do Xardasa jest nacechowany głęboką pogardą —
                  nazywa go „szczurem" i „zdrajcą". Dopiero po wykonaniu jego
                  polecenia ujawnia, kim naprawdę jest:
                </p>

                <Quote>
                  <p>
                    „Jeszcze się nie domyśliłeś? Jestem tym, kim powinien być
                    Xardas."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Wiernym sługą Beliara. Jednak ambicje tego zdrajcy z każdym
                    dniem stawały się coraz większe i w końcu chciał obalić
                    samego boga."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== GWARDIA KRÓLA RHOBARA — SEKCJA ===== */}
              <div id="gwardia">
                <h2 className={styles.sectionTitle}>
                  Gwardia Króla Rhobara — Misja za Barierą
                </h2>
                <p>
                  W Kolonii Karnej działa tajna grupa ludzi wysłanych za barierę
                  na rozkaz króla Rhobara. Ich misją jest odkrycie prawdy o
                  niepowodzeniu rytuału, który miał stworzyć barierę magiczną —
                  a który zamiast tego, rozrósł się do monstrualnych rozmiarów.
                </p>

                <Quote source="Kira">
                  <p>
                    „Król wysłał mnie za barierę, żebym dowiedziała się prawdy o
                    niepowodzeniu rytuału."
                  </p>
                </Quote>

                <Quote source="Kira">
                  <p>
                    „Najwyższa Rada Ognia odebrała bardzo niepokojący impuls.
                    Ich zdaniem, inkantację podczas rytuału zakłóciła bardzo
                    mroczna i bardzo stara magia."
                  </p>
                </Quote>

                <Quote source="Kira">
                  <p>
                    „Podobno ta magia może bezpośrednio wpłynąć na przyszłość
                    całej Myrtany. Mamrotali też coś o tym, że magia runiczna
                    jest zagrożona."
                  </p>
                </Quote>

                <p>
                  Grupa składa się z przynajmniej czterech osób — Kiry
                  (przywódczyni misji), Krolla i Volara (gwardzistów z
                  przybocznej gwardii króla) oraz Rosta (bliskiego Kirze
                  człowieka). Nie byli więźniami — trafili za Barierę z własnej
                  woli, choć nie do końca dobrowolnie. Po przybyciu do Kolonii,
                  ich misja szybko napotkała trudności — bandyci Quentina
                  porwali Kirę, Volar stanął po ich stronie, by chronić swoją
                  Panią od wewnątrz, Kroll został schwytany i wtrącony do lochów
                  Starego Obozu, a Rost popadł w szaleństwo.
                </p>
              </div>

              {/* ===== KIRA ===== */}
              <CharacterCard
                id="kira"
                name="Kira"
                role="Wysłanniczka Króla Rhobara — przywódczyni tajnej misji królewskiej"
              >
                <p>
                  Kira to kobieta o silnym charakterze, ostrej mowie i wyraźnej
                  arogancji, która zdradza jej wysokie pochodzenie. Przy
                  pierwszym spotkaniu nie kryje pogardy wobec rozmówcy:
                </p>

                <Quote>
                  <p>„Jesteś głuchy czy po prostu głupi?"</p>
                </Quote>

                <Quote>
                  <p>„A co mi zrobisz? Wychędożysz mnie?"</p>
                </Quote>

                <Quote>
                  <p>
                    „Nie rób takiej nieszczęśliwej miny chłoptasiu. Witaj w
                    Kolonii Karnej, a to nie miejsce dla mięczaków."
                  </p>
                </Quote>

                <p>
                  Pod maską cynizmu kryje się jednak ktoś, kto wiernie służy
                  Myrtanie. Kira trafiła za barierę nie jako zwykła skazana,
                  lecz na rozkaz samego króla:
                </p>

                <Quote>
                  <p>
                    „Król wydał mi rozkaz, a królom raczej się nie odmawia.
                    Miałam do wyboru dać głowę katu albo odkupić winy i zgłosić
                    się na 'ochotnika'."
                  </p>
                </Quote>

                <Quote>
                  <p>„Ale moje zbrodnie to nie twoja sprawa."</p>
                </Quote>

                <p>
                  Kira nie zdradza natury swoich przewinień — ale jasne jest, że
                  przed wtrąceniem za barierę musiała być osobą wpływową na
                  dworze.
                </p>
              </CharacterCard>

              {/* ===== KROLL ===== */}
              <CharacterCard
                id="kroll"
                name="Kroll"
                role="Gwardzista królewski"
              >
                <p>
                  Kroll to doświadczony wojak, który trafił do lochów Starego
                  Obozu po nieudanej próbie obrony Kiry przed bandytami. Przy
                  pierwszym spotkaniu zaskakuje desperacją i sprytem typowym dla
                  kogoś, kto wiele przeżył:
                </p>

                <Quote>
                  <p>
                    „Pomóż mi się stąd wydostać, a na pewno tego nie
                    pożałujesz."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== VOLAR ===== */}
              <CharacterCard
                id="volar"
                name="Volar"
                role="Zdrajca z honorem — gwardzista królewski"
              >
                <p>
                  Volar to gwardzista, który podczas walki o Kirę podjął
                  kontrowersyjną decyzję — stanął po stronie bandytów Quentina.
                  Jak wyjaśnia Kroll:
                </p>

                <Quote source="Kroll">
                  <p>
                    „On też jest gwardzistą. Podczas walki kiedy było już
                    wiadome, że nie zdołamy wygrać, stanął po stronie bandytów."
                  </p>
                </Quote>

                <Quote source="Kroll">
                  <p>
                    „Quentinowi to się spodobało i przyjął go do bandy. Wiem, że
                    Volar ciągle czuwa nad naszą Panią."
                  </p>
                </Quote>

                <p>
                  Przy spotkaniu z obcymi Volar zachowuje się agresywnie i
                  zachowuje pozory — jest brutalny i krótki w słowach:
                </p>

                <Quote>
                  <p>„Stój! Ani kroku dalej. Nikt nie wejdzie do jaskini."</p>
                </Quote>

                <Quote>
                  <p>„Spadaj gnoju!"</p>
                </Quote>
              </CharacterCard>

              {/* ===== ROST ===== */}
              <CharacterCard
                id="rost"
                name="Rost"
                role="Szaleniec — bliski człowiek Kiry"
              >
                <p>
                  Rost to pierwsza postać, na którą gracz może natrafić w
                  kontekście porwania Kiry — i jest to spotkanie gwałtowne.
                  Opętany gniewem i rozpaczą, Rost atakuje każdego, kogo
                  podejrzewa o związek z bandytami:
                </p>

                <Quote>
                  <p>„Zabrali ją! Zabrali!"</p>
                </Quote>

                <Quote>
                  <p>„Te sukinsyny! Ci bandyci chędożeni! Porwali ją!"</p>
                </Quote>

                <Quote>
                  <p>„Ty... Wyglądasz jak oni! Giń, sukinsynie!"</p>
                </Quote>
              </CharacterCard>

              {/* ===== LORD KORTHAGOR ===== */}
              <CharacterCard
                id="lord-korthagor"
                name="Lord Korthagor"
                role="Upadły paladyn — przeklęty strażnik groty"
              >
                <p>
                  Znany początkowo jako „Strażnik Groty", Lord Korthagor to
                  potężny wojownik uwięziony klątwą, która skazuje go na wieczną
                  wartę przed świątynią.
                </p>

                <p>
                  Korthagor czeka na kogoś godnego, kto stoczy z nim walkę i
                  uwolni go od klątwy:
                </p>

                <Quote>
                  <p>„Nareszcie jesteś śmiertelniku. Czekałem na ciebie."</p>
                </Quote>

                <Quote>
                  <p>
                    „Musisz stoczyć ze mną walkę, takie jest twoje
                    Przeznaczenie."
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
