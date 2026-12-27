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

export default function Przemytnicy() {
  const sections = [
    { id: "o-obozie", label: "O obozie" },
    { id: "thangor", label: "Thangor" },
    { id: "korth", label: "Korth" },
    { id: "servin", label: "Servin" },
    { id: "anghar", label: "Anghar" },
    { id: "kyro", label: "Kyro" },
    { id: "nikolas", label: "Nikolas" },
    { id: "monk", label: "Monk" },
  ];

  const { activeId, handleTocClick } = useTocHighlight(sections);

  return (
    <Layout
      title="Przemytnicy"
      description="Przemytnicy z Górniczej Doliny w Mrocznych Tajemnicach"
    >
      <div className={styles.pageWrapper}>
        <div className={styles.container}>
          <h1 className={styles.title}>Przemytnicy z Górniczej Doliny</h1>
          <p className={styles.subtitle}>
            Frakcja Przemytników w Mrocznych Tajemnicach
          </p>
          <p className={styles.headerQuote}>
            „Że kurwa co?"
            <span className={styles.headerQuoteSource}>
              — Thangor
              <button
                className={styles.playButton}
                onClick={() =>
                  new Audio("/Sounds/INFO_THANGOR_PROBLEM_09_21.WAV").play()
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
                Przemytnicy to niewielka, ale zwarta grupa ludzi, która przed
                pojawieniem się magicznej bariery zajmowała się szmuglowaniem
                magicznej rudy z Górniczej Doliny na kontynent.
              </p>

              <Quote source="Servin">
                <p>
                  „Od jakichś pięciu lat szmuglujemy magiczną rudę z Górniczej
                  Doliny na kontynent."
                </p>
              </Quote>

              <p>
                Przemytnicy utrzymywali niepisaną umowę z Quentinem, hersztem
                lokalnych bandytów — ruda w zamian za broń, jedzenie, alkohol i
                inne towary deficytowe w Kolonii:
              </p>

              <Quote source="Servin">
                <p>
                  „Mamy niepisaną umowę z tutejszym hersztem bandytów,
                  Quentinem. On nam załatwia rudę, a my w zamian dostarczamy
                  wszystko to, czego w Kolonii jest jak na lekarstwo: broń,
                  żarcie, wódę no i oczywiście panienki..."
                </p>
              </Quote>

              <p>
                Na kontynencie chętnych na rudę nie brakowało — trafiała nawet
                do orków:
              </p>

              <Quote source="Servin">
                <p>
                  „Pewnie mi nie uwierzysz, ale parę razy sprzedaliśmy kilka
                  skrzyń orkom. (...) ci orkowie tutaj to banda zdziczałych
                  bestii. Ale ci na kontynencie to już zupełnie inna śpiewka.
                  Zdziwiłbyś się ilu ludzi im służy..."
                </p>
              </Quote>

              <p>
                Pół roku temu, statek Przemytników rozbił się podczas sztormu:
              </p>

              <Quote source="Servin">
                <p>
                  „Pół roku temu, jak zwykle płynęliśmy po odbiór kolejnej
                  dostawy. Nagle na morzu rozpętało się prawdziwe piekło. (...)
                  widziałem lewiatana jak ciebie teraz. Skurczybyk był wielki
                  jak stodoła i paskudny jak moja żonka (...) Straciliśmy cały
                  ładunek, większość załogi, a co najgorsze, utknęliśmy na tym
                  cholernym zadupiu."
                </p>
              </Quote>

              <p>
                Nad Doliną pojawiła się bariera, a próba jej sforsowania
                zakończyła się tragicznie:
              </p>

              <Quote source="Servin">
                <p>
                  „Żeby było śmieszniej, nad całą Doliną nie wiadomo skąd
                  pojawiła się jakaś cholerna bariera magiczna. Kilku z nas
                  skleciło tratwę i próbowało sforsować barierę, ale to co z
                  nich zostało nie nadawało się nawet na nawóz."
                </p>
              </Quote>

              <p>
                Na statku było więcej załogi, ale nikt poza obecnymi członkami
                nie przeżył:
              </p>

              <Quote source="Servin">
                <p>
                  „Oczywiście na statku było nas więcej, ale nikt poza nami nie
                  przeżył sztormu."
                </p>
              </Quote>

              <p>
                Pomimo uwięzienia, Thangor postanowił kontynuować działalność:
              </p>

              <Quote source="Servin">
                <p>
                  „Thangor stwierdził, że wcześniej lub później barierę szlag
                  trafi i znowu wrócimy do szmuglerki. Dlatego dalej skupujemy
                  rudę od bandytów."
                </p>
              </Quote>

              <p>
                Sam Thangor potwierdza te słowa, dodając surowość swego stylu:
              </p>

              <Quote source="Thangor">
                <p>
                  „Tutaj albo robisz coś dla rudy, albo próbujesz przetrwać,
                  albo zdychasz, a i tak nikt po tobie nie uroni nawet jednej
                  łzy."
                </p>
              </Quote>

              <Quote source="Thangor">
                <p>
                  „Dlatego przez cały czas skupujemy magiczną rudę od zbirów
                  Quentina. W zamian dajemy tym gnojkom wszystko co może się
                  przydać skazańcom zamkniętym w Kolonii Karnej."
                </p>
              </Quote>

              <p>
                Hierarchia grupy jest prosta — niepodzielnie rządzi Thangor,
                Korth pełni funkcję strażnika, Servin jest kwatermistrzem i
                handlarzem, Anghar kuje broń, a reszta wykonuje zadania w
                terenie. Zdrajców i złodziei karzą śmiercią.
              </p>

              <Quote source="Servin">
                <p>
                  „Poza tym, tutaj rządzimy my, a w szczególności Thangor. I
                  lepiej o tym nie zapominaj."
                </p>
              </Quote>

              {/* ===== THANGOR ===== */}
              <CharacterCard
                id="thangor"
                name="Thangor"
                role="Przywódca Przemytników — Szef, strateg, dowódca"
              >
                <p>
                  Thangor to bezwzględny przywódca Przemytników, człowiek o
                  stalowych nerwach i ostrym języku. Nie toleruje głupoty,
                  pochlebstwa ani marnowania czasu:
                </p>
                <Quote>
                  <p>
                    „Gówno mnie obchodzi, co też chodzi ci po głowie. Jeżeli
                    otwierasz dziób w mojej obecności, to albo masz bardzo ważki
                    powód, albo jesteś skończonym kretynem."
                  </p>
                </Quote>
                <p>Zaczepianie go bez powodu grozi śmiercią:</p>
                <Quote>
                  <p>
                    „Ale jeżeli jeszcze raz będziesz mi przeszkadzał bez powodu,
                    to nabiję twój pusty łeb na maszt tego cholernego wraku."
                  </p>
                </Quote>
                <p>
                  Pod maską bezwzględności kryje się jednak przenikliwy
                  przywódca, który doskonale wie, co robią jego ludzie i potrafi
                  docenić lojalność. Ma też niespodziewanie ludzką stronę — jego
                  maskotką jest biały wilk o imieniu{" "}
                  <strong>Puszek Okruszek</strong>, a głowa trolla (który wypił
                  mu beczkę ulubionego bimbru) wisi na ścianie jego chatki. Jak
                  ostrzega Servin:{" "}
                  <em>„Pamiętaj, z Thangorem nie ma żartów!"</em>
                </p>
                <p>
                  Ten, kto wytrwa wystarczająco długo, może odkryć, że za fasadą
                  twardego szefa kryje się człowiek o znacznie głębszej
                  przeszłości, niż się wydaje.
                </p>
                <p>
                  <strong>Przeszłość:</strong> Servin wspomina, że Thangor i
                  Korth byli niegdyś najemnikami w legendarnej{" "}
                  <strong>Kompanii Braci</strong>, a Thangor bardzo dobrze zna
                  Lee{" "}
                  <em>
                    „jeszcze z czasów, kiedy dowódca Najemników był generałem w
                    służbie króla Rhobara"
                  </em>
                  .
                </p>
              </CharacterCard>

              {/* ===== KORTH ===== */}
              <CharacterCard
                id="korth"
                name="Korth"
                role="Strażnik Obozu — Wojownik, prawa ręka Thangora"
              >
                <p>
                  Korth to pierwszy Przemytnik, na którego napotykają przybysze.
                  Z mieczem w dłoni, gotowy do ataku:
                </p>
                <Quote>
                  <p>
                    „Czego tu szukasz, włóczęgo?! I lepiej żebyś miał dobry
                    powód!"
                  </p>
                </Quote>
                <p>
                  Kto nie ma powodu, by się do niego zbliżać, narazi się na
                  natychmiastowy atak:{" "}
                  <em>„Nikt nie będzie się tutaj pałętał bez powodu!"</em> Pod
                  surową skorupą kryje się jednak człowiek z własnym kodem
                  honorowym. Potrafi docenić bezinteresowną pomoc — rzecz
                  niezwykle rzadką w Kolonii:
                </p>
                <Quote>
                  <p>
                    „Większość ze skazańców poderżnęłaby gardło własnej matce,
                    gdyby dostali za to choć trochę rudy."
                  </p>
                </Quote>
                <p>
                  Wraz z Thangorem tworzył zręby grupy przemytniczej. Servin
                  wspomina:{" "}
                  <em>
                    „Thangor i Korth byli kiedyś najemnikami. Należeli do
                    legendarnej Kompanii Braci."
                  </em>{" "}
                  Zna Kyro od dwóch lat i jest pewien jego lojalności, natomiast
                  do Nikolasa odnosi się z jawną podejrzliwością:{" "}
                  <em>
                    „Ten gnojek myśli, że jak jego ojciec był baronem to
                    wszystko mu wolno."
                  </em>
                </p>
                <p>
                  Choć z początku sprawia wrażenie prostego brutala — to jednak
                  ci, którzy poznają go bliżej, mogą się przekonać, że skrywa
                  też własne sekrety i zaskakujące słabości.
                </p>
              </CharacterCard>

              {/* ===== SERVIN ===== */}
              <CharacterCard
                id="servin"
                name="Servin"
                role="Kwatermistrz — Handlarz, łuczarz, gawędziarz"
              >
                <p>
                  Servin to chodzące źródło informacji o Przemytnikach i ich
                  historii. Gadatliwy, żartobliwy i nieco złośliwy starszy pan,
                  który na pytanie o historię grupy odpowiada:
                </p>
                <Quote>
                  <p>
                    „To dość długa historia. Ale czemu nie... Tylko, że trochę
                    zaschło mi w gardle od tego gadania. Wróć z piwem, to może
                    dowiesz się czegoś więcej."
                  </p>
                </Quote>
                <p>Z zawodu łuczarz z Khorinis:</p>
                <Quote>
                  <p>
                    „Jak już wiesz nazywam się Servin. Nie jest też żadną
                    tajemnicą, że kiedyś byłem łuczarzem w Khorinis. Jednak
                    wytwarzanie łuków i strzał nie jest zbyt intratnym
                    zajęciem."
                  </p>
                </Quote>
                <p>
                  Zakład sprzedał swojemu czeladnikowi Bosperowi, a już
                  wcześniej sprzedawał łuki Przemytnikom z pominięciem podatków.
                  Thangora znał od dawna:{" "}
                  <em>
                    „Pomijając nasze wspólne interesy, to niejedną noc
                    przepiliśmy razem w barze Orlana."
                  </em>{" "}
                  Za młodu trudnił się też najemnictwem:{" "}
                  <em>
                    „Za czasów młodości sprzedawałem mój miecz każdemu kogo było
                    na to stać."
                  </em>
                </p>
                <p>
                  Obecnie pełni funkcję kwatermistrza i głównego handlarza
                  grupy. To on jako jedyny chętnie opowiada o przeszłości
                  wszystkich Przemytników i dzieli się informacjami o tym, co
                  spotkało grupę. Mimo pozornie beztroskiego tonu, jego
                  opowieści zdradzają człowieka, który w życiu widział znacznie
                  więcej, niż sam przyznaje.
                </p>
              </CharacterCard>

              {/* ===== ANGHAR ===== */}
              <CharacterCard
                id="anghar"
                name="Anghar"
                role="Kowal — Były Paladyn Innosa"
              >
                <p>
                  Na pierwszy rzut oka — Anghar to po prostu szorstki, wiecznie
                  zajęty kowal:
                </p>
                <Quote>
                  <p>„Czego chcesz. Nie widzisz, że mam pełne ręce roboty?"</p>
                </Quote>
                <p>
                  Kucie mieczy na wymianę handlową z bandytami to jego główne
                  zadanie i źródło frustracji — wieczny brak stali i presja ze
                  strony Thangora na dotrzymanie terminów.
                </p>
                <p>
                  Jednak jego prawdziwa historia, ujawniana stopniowo w miarę
                  zdobywania jego zaufania, jest znacznie głębsza. Servin
                  wspomina:
                </p>
                <Quote source="Servin">
                  <p>
                    „Anghar podobno był kiedyś paladynem. Dasz wiarę? Paladyn w
                    Kolonii! (...) Kiedyś po pijaku bełkotał coś o jakimś
                    Kapitanie Garondzie. Mówił, że naraził się mu, bo nie
                    wykonał rozkazu."
                  </p>
                  <p>
                    „Ten Garond kazał jego oddziałowi wyciąć w pień całą wioskę
                    wyznawców Beliara. Tylko, że tam były też kobiety i
                    dzieci..."
                  </p>
                  <p>
                    „Anghar nie wykonał rozkazu i złamał swój miecz, a Hagen
                    zamiast go zabić na miejscu, za zasługi w służbie Innosa
                    wysłał go do Kolonii Karnej."
                  </p>
                  <p>
                    „Na szczęście dla Anghara, na królewski okręt napadli piraci
                    pod wodzą Wściekłego Psa Grega. Anghar zdołał dopłynąć wpław
                    do brzegu."
                  </p>
                </Quote>
                <p>
                  Pod szorstkim wyglądem kowala kryje się człowiek z głęboką
                  raną w sercu. Na pytania o Paladynów reaguje z wyczuwalnym
                  bólem — pytanie go o przeszłość bez zbudowanego wcześniej
                  zaufania kończy się ostrą reprymendą:{" "}
                  <em>„Ten stary pijak za dużo gada."</em> Kto jednak wytrwa i
                  zdobędzie jego szacunek, może usłyszeć pełną historię, w tym
                  słowa, które przechodzą dreszcze:
                </p>
                <Quote>
                  <p>
                    „Do dzisiaj słyszę w snach ich krzyki i wołania o pomoc. A
                    wiesz kogo wzywali na pomoc? Innosa..."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== KYRO ===== */}
              <CharacterCard
                id="kyro"
                name="Kyro"
                role="Myśliwy — Kurier, handlarz trofeami"
              >
                <p>
                  Kyro to myśliwy „z dziada pradziada", który wraz z Nikolasem
                  został wysłany przez Thangora z dostawą rudy do Quentina.
                  Jednak droga powrotna zakończyła się tragedią — Nikolas
                  namówił go na skrót koło rzeki, który okazał się śmiertelną
                  pułapką. Z jaskini wypadła horda goblinów. Nikolas potknął się
                  i zginął, a Kyro ledwie uszedł z życiem.
                </p>
                <p>
                  Przerażony gniewem Thangora i Kortha, Kyro nie wrócił do
                  obozu. Zamiast tego schował rudę i postanowił „dać sobie
                  spokój z Przemytnikami" i wrócić do polowania na własną rękę.
                  Jedyne, czego żałuje, to utrata łuku rodzinnego, bezcennej
                  pamiątki przechodzącej z ojca na syna od pokoleń. Łuk nie ma
                  wielkiej wartości materialnej, ale jest dla niego bezcenny.
                </p>
                <p>Kyro jest nieufny, opryskliwy wobec nieznajomych:</p>
                <Quote>
                  <p>„Spadaj stąd, zanim cię zabiję."</p>
                </Quote>
                <p>
                  Ale pod maską twardego faceta kryje się człowiek, który po
                  prostu miał pecha i się boi. Po odzyskaniu łuku staje się
                  wdzięczny i lojalny — dotrzymuje słowa, oddaje rudę i nie
                  zapomina o przysłudze. Jeśli bohater zgodzi się zataić, że
                  Kyro żyje, ten zaczyna nowe życie jako myśliwy.
                </p>
                <p>
                  Z dialogów wyłania się obraz kogoś mniej twardego, niż reszta
                  Przemytników — bardziej pragmatycznego i mniej skłonnego do
                  walki, za to dobrze znającego wartość trofeów myśliwskich
                  (rogi cieniostwora, kły trolla).
                </p>
              </CharacterCard>

              {/* ===== NIKOLAS ===== */}
              <CharacterCard
                id="nikolas"
                name="Nikolas"
                role="Zaginiony Towarzysz — Kurier (nie żyje)"
              >
                <p>
                  O Nikolasie wiemy niewiele, a źródła informacji są wyłącznie
                  relacjami innych. Był towarzyszem Kyro w ostatniej i
                  niefortunnej wyprawie do Quentina. Podobno pochodził z bogatej
                  rodziny:
                </p>
                <Quote>
                  <p>
                    „Ten gnojek myśli, że jak jego ojciec był baronem to
                    wszystko mu wolno."
                  </p>
                </Quote>
                <p>
                  — mówi Korth, który wyraźnie go nie lubił. Korth podejrzewał
                  go nawet o zdradę. Servin wspomina jedynie, że Nikolas
                  dołączył do Przemytników przed ich ostatnim rejsem.
                </p>
                <p>
                  Nikolas zginął w jaskini goblinów, ponieważ poległ na
                  fałszywym skrócie, o którym dowiedział się od Aidana. Przy
                  jego ciele pozostał łuk Kyro.
                </p>
              </CharacterCard>

              {/* ===== MONK ===== */}
              <CharacterCard
                id="monk"
                name="Monk"
                role="Zabójca z Gildii Złodziei — Były płatny zabójca, ostrzyciel mieczy"
              >
                <p>
                  Monk to najbardziej enigmatyczna i zamknięta w sobie postać w
                  obozie Przemytników. Pierwszym kontaktem z nim jest zimny
                  prysznic:
                </p>
                <Quote>
                  <p>„Gówno mnie obchodzi, co tu robisz i kim jesteś."</p>
                </Quote>
                <p>
                  Nie traci czasu na uprzejmości — natychmiast przechodzi do
                  konkretów. Jest pragmatyczny do bólu i transakcyjny w
                  relacjach:
                </p>
                <Quote>
                  <p>
                    „Ty chcesz pogadać z Thangorem, a ja chcę coś odzyskać. Ty
                    pomożesz mi, a ja w zamian pogadam z Thangorem."
                  </p>
                </Quote>
                <p>
                  Nie robi niczego bezinteresownie. W obozie pełni rolę
                  ostrzyciela mieczy wykutych przez Anghara ({" "}
                  <em>„muszę ostrzyć te pieprzone miecze"</em>), a oprócz tego
                  zajmuje się pozyskiwaniem ziela, które trafia potem do
                  bandytów Quentina w ramach wymian handlowych:
                </p>
                <Quote>
                  <p>
                    „Bierz tę paczkę ziela i spadaj. Tylko żebyś nic nie wypalił
                    po drodze! Zdobycie tego gówna sporo mnie kosztowało."
                  </p>
                </Quote>
                <p>
                  Na temat jego przeszłości wiemy głównie z relacji Servina:
                </p>
                <Quote source="Servin">
                  <p>
                    „A co do Monka, to on mało mówi o swojej przeszłości. Wiem
                    jednak, że pracował dla Gildii Złodziei w Khorinis. Miał
                    jednak jakąś sprzeczkę z szefową Cassią i musiał szybko
                    zniknąć. Zdaje się, że poszło o podział łupów."
                  </p>
                </Quote>
                <p>
                  Monk ma kontakty w Starym Obozie — kopacz Gilbert jest mu
                  winien 500 bryłek rudy za bliżej nieokreśloną „przysługę".
                  Woli działać po cichu:
                </p>
                <Quote>
                  <p>
                    „Zrób to po cichu. Nie chcę mieć na głowie bandy strażników.
                    I tak te szmaty ze Starego Obozu za nami nie przepadają."
                  </p>
                </Quote>
                <p>
                  Choć sprawia wrażenie zimnego i obojętnego, ci którzy wykażą
                  się skutecznością, mogą liczyć na skąpe, ale szczere uznanie:
                </p>
                <Quote>
                  <p>„Jednak na coś się przydałeś."</p>
                </Quote>
              </CharacterCard>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
