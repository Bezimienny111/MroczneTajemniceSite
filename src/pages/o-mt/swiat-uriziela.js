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

export default function SwiatUriziela() {
  const sections = [
    { id: "wstep", label: "Wstęp" },
    { id: "uriziel", label: "Uriziel" },
    { id: "czarny-mag", label: "Czarny Mag" },
    { id: "dick-advo", label: "Dick Advo" },
    { id: "najemnicy", label: "Najemnicy" },
    { id: "drow", label: "Drow", indent: true },
    { id: "aver", label: "Aver", indent: true },
    { id: "uther-arthas-som", label: "Uther, Arthas, Som", indent: true },
    { id: "smok", label: "Smok" },
    { id: "ugh-zan", label: "Ugh-Zan" },
    { id: "tajemnica-pradawnych", label: "Tajemnica Pradawnych" },
    { id: "avatar-innosa", label: "Avatar Innosa", indent: true },
    { id: "syn-innosa", label: "Syn Innosa", indent: true },
  ];

  const { activeId, handleTocClick } = useTocHighlight(sections);

  return (
    <Layout
      title="Świat Uriziela"
      description="Uriziel i jego poplecznicy w Mrocznych Tajemnicach"
    >
      <div className={styles.pageWrapper}>
        <div className={styles.container}>
          <h1 className={styles.title}>Świat Uriziela</h1>
          <p className={styles.subtitle}>
            Uriziel i jego poplecznicy w Mrocznych Tajemnicach
          </p>
          <p className={styles.headerQuote}>
            „Ja jestem Uriziel, Arcymag samego Beliara. To przede mną drżą
            Pradawni i ten ich ciotowaty bóg."
            <span className={styles.headerQuoteSource}>
              — Uriziel
              <button
                className={styles.playButton}
                onClick={() =>
                  new Audio("/Sounds/INFO_URIZIEL_HELLO_02_02.WAV").play()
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
              {/* ===== WSTĘP ===== */}
              <div id="wstep">
                <h2 className={styles.sectionTitle}>Wstęp</h2>
              </div>

              <p>
                W sercu finału głównego wątku Mrocznych Tajemnic, gracz staje
                twarzą w twarz z jedną z najpotężniejszych i najbardziej
                bezwzględnych postaci całej fabuły — Urizielem, arcymagiem
                samego Beliara. To nie jest zwykły antagonista — to ktoś, kto
                przez lata w cieniu knuł własne plany, zdołał przechytrzyć
                Pradawnych, skraść ich najcenniejszą relikwię i siłą
                podporządkować sobie istoty wolne z natury — szamana orków,
                potężnego smoka. Wokół niego, skupia się mroczna enklawy:
                lojalni słudzy, cyniczni najemnicy i zniewoleni sojusznicy.
              </p>

              {/* ===== URIZIEL ===== */}
              <CharacterCard
                id="uriziel"
                name="Uriziel"
                role="Główny antagonista — Mroczny Arcymag"
              >
                <p>
                  Uriziel to postać, która przez długi czas pozostawała jedynie
                  cieniem — imieniem wypowiadanym z lękiem przez innych. Gdy
                  gracz w końcu staje przed nim, napotyka kogoś zaskakującego:
                  nie szaleńca, lecz człowieka o lodowatej pewności siebie i
                  przeszywającym intelekcie. Uriziel nie grozi — on po prostu
                  stwierdza fakty.
                </p>

                <Quote>
                  <p>
                    „Twoje Przeznaczenie nie zostało jeszcze określone przez
                    bogów. Jesteś Panem własnego życia śmiertelniku."
                  </p>
                </Quote>

                <p>
                  Niegdyś sam zetknął się ze ścieżką Pradawnych — i świadomie ją
                  odrzucił. Widzi w niej fałsz i zakłamanie — naiwność tych,
                  którzy gotowi są oddać wszystko za resztki uwagi od istot
                  wyższych. Zamiast błagać o wiedzę, postanowił ją zdobyć.
                  Ukradł Pradawnym ich najcenniejszą relikwię i zmierza ku
                  rytuałowi, który zmieni oblicze świata.
                </p>

                <Quote>
                  <p>
                    „Zdobyłem ich najcenniejszą relikwię i wkrótce odprawię
                    rytuał Przywołania! Nadszedł czas zagłady świata
                    śmiertelników."
                  </p>
                </Quote>

                <p>
                  Co wyróżnia go spośród innych antagonistów? Uriziel nie
                  lekceważy gracza. Dostrzega w nim potencjał i jest gotowy
                  złożyć ofertę. Obiecuje wiedzę, potęgę i wolność od jarzma
                  przeznaczenia. Czy to szczerość, czy tylko kolejna manipulacja
                  — trudno orzec.
                </p>

                <Quote>
                  <p>
                    „Jest jednak w tobie ogromny potencjał, który szkoda by było
                    zmarnować."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== CZARNY MAG ===== */}
              <CharacterCard
                id="czarny-mag"
                name="Czarny Mag"
                role="Zaufany sługa Uriziela, dowódca enklawowej straży"
              >
                <p>
                  Pierwszy z dwóch mistrzów Ciemności to oficer o pragmatycznym
                  podejściu — wykonuje rozkazy swojego Pana bez zbędnych emocji,
                  lecz z wyraźną dumą ze służby. Zarządza innymi sługami w
                  enklawie i jako pierwszy test staje na drodze bohatera.
                </p>

                <Quote>
                  <p>
                    „Hardy jesteś, ale to dobrze. Tutaj przeżywają nie tylko
                    najsilniejsi, ale także najsprytniejsi."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== DICK ADVO ===== */}
              <CharacterCard
                id="dick-advo"
                name="Dick Advo"
                role="Strażnik samotni Uriziela"
              >
                <p>
                  Drugi mistrz Ciemności to strażnik bezpośrednio ochraniający
                  wejście do samotni Arcymaga. W odróżnieniu od swojego
                  poprzednika, jest jawnie wrogi — nie ukrywa pogardy wobec
                  bohatera i toleruje jego obecność wyłącznie na rozkaz Pana.
                </p>

                <Quote>
                  <p>
                    „Zabiłeś wielu spośród mych braci, ale już wkrótce sam do
                    nich dołączysz!"
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Pamiętaj jednak, że będę cię uważnie obserwował. Jeżeli
                    chociaż krzywo spojrzysz na mojego Mistrza, stracisz coś
                    więcej niż tylko życie."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== NAJEMNICY ===== */}
              <div id="najemnicy">
                <h2 className={styles.sectionTitle}>Najemnicy</h2>
              </div>

              {/* ===== DROW ===== */}
              <CharacterCard
                id="drow"
                name="Drow"
                role="Najemnik — płatny zabójca, pierwszy ze strażników enklawy"
              >
                <p>
                  Drow to zawodowy najemnik o wyjątkowej właściwości — zdaje się
                  słyszeć lub wyczuwać myśli rozmówcy. Pewny siebie, ironiczny,
                  o czarnym poczuciu humoru. Paradoksalnie, spośród wszystkich
                  sług Uriziela, to właśnie Drow ma najbardziej wyraźny kodeks
                  moralny.
                </p>

                <Quote>
                  <p>
                    „Ja nigdy nie złamałem danego słowa i zawsze wywiązywałem
                    się z kontraktu."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Twoje myśli są równie zrozumiałe, co grymas na twojej
                    twarzy."
                  </p>
                </Quote>

                <p>
                  Wie, kto jest jego pracodawcą i nie kryje tej wiedzy przed
                  intrygującymi go rozmówcami. Traktuje bohaterów jak
                  ciekawostkę — ale kontrakt, to kontrakt.
                </p>

                <Quote>
                  <p>
                    „To Uriziel, Arcymag samego Beliara. Znajdziesz go w jego
                    samotni, ale lepiej, żebyś miał dobry powód, aby
                    przeszkadzać mu w badaniach."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== AVER ===== */}
              <CharacterCard
                id="aver"
                name="Aver"
                role="Najemnik o darze jasnowidzenia"
              >
                <p>
                  Aver jest spośród całej grupy najemnicy najbardziej
                  niepokojący — nie walczy słowami ani żelastwem, lecz rzucanymi
                  w twarz przepowiedniami. Twierdzi, że słyszy myśli — a śmierć
                  poczuje z wyprzedzeniem.
                </p>

                <Quote>
                  <p>„Słyszę twoje chore myśli."</p>
                </Quote>

                <Quote>
                  <p>
                    „Już wkrótce zdechniesz jak bezpański pies. Będziesz umierał
                    w samotności i strachu. Twoje poświęcenie okaże się twoją
                    zagładą."
                  </p>
                </Quote>

                <p>
                  Złowróżbny i bezwzględny. Nie zadaje pytań, tylko wykonuje
                  wyrok.
                </p>
              </CharacterCard>

              {/* ===== UTHER, ARTHAS, SOM ===== */}
              <CharacterCard
                id="uther-arthas-som"
                name="Uther, Arthas, Som"
                role="Najemnicy — straż enklawy"
              >
                <p>
                  Trzech milczących profesjonalistów. Każdy z nich odpędza
                  intruzów jednym zdaniem — bez wyjaśnień, bez negocjacji. Ich
                  obecność buduje atmosferę enklawy jako miejsca, gdzie nawet
                  rozmowa jest luksusem.
                </p>

                <Quote source="Uther">
                  <p>„Odejdź człowieku! Jestem zajęty."</p>
                </Quote>

                <Quote source="Arthas">
                  <p>„Nie widzisz, że jestem zajęty?! Spadaj!"</p>
                </Quote>

                <Quote source="Som">
                  <p>
                    „Nie mam ochoty na rozmowę. Bierz dupsko w troki i spadaj
                    stąd."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== SMOK ===== */}
              <CharacterCard
                id="smok"
                name="Smok"
                role="Strażnik przejścia, więzień Uriziela — zniewolona bestia"
              >
                <p>
                  Smok to jedyna istota w otoczeniu Uriziela, która służy mu
                  wbrew własnej woli. Wolna, dumna i pełna pogardy wobec
                  ludzkości — a mimo to przykuta do jednego miejsca przez coś,
                  czego nie jest w stanie poświęcić.
                </p>

                <Quote>
                  <p>
                    „Ja nikomu nie służę robaku! Jestem wolną istotą. Muszę
                    jednak wypełniać wolę jednego z twoich pobratymców."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Zostałem zmuszony do służby przez Mrocznego Arcymaga. Dla
                    was ludzi, nic nie jest święte, dążycie do swoich celów po
                    trupach waszych wrogów."
                  </p>
                </Quote>

                <p>
                  Nienawidzi ludzi za ich okrucieństwo i zdolność do
                  instrumentalizowania wszystkiego — ale potrafi dostrzec
                  wyjątki. Tym, którzy potrafią naprawdę go wysłuchać — może
                  okazać się czymś więcej, niż tylko przeszkodą.
                </p>
              </CharacterCard>

              {/* ===== UGH-ZAN ===== */}
              <CharacterCard
                id="ugh-zan"
                name="Ugh-Zan"
                role="Więzień maga, Najwyższy Szaman orków (tylko Mroczne Tajemnice 2.5)"
              >
                <p>
                  Ugh-Zan to postać, która w tej enklawie wyraźnie nie pasuje.
                  Nie jest sługą Uriziela — jest jego ofiarą. Dawny najwyższy
                  szaman plemienia, czczący nie Beliara — lecz Adanosa, którego
                  nazywa Ojcem Mórz.
                </p>

                <Quote>
                  <p>
                    „Ja być Ugh-Zan. Wielki Syn-Ducha. Najwyższy Szaman. Zanim
                    przybyć zły mag."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== TAJEMNICA PRADAWNYCH ===== */}
              <div id="tajemnica-pradawnych">
                <h2 className={styles.sectionTitle}>Tajemnica Pradawnych</h2>
              </div>

              {/* ===== AVATAR INNOSA ===== */}
              <CharacterCard
                id="avatar-innosa"
                name="Avatar Innosa"
                role="Wysłannik Pana Ognia — były śmiertelnik, obecnie boski wysłannik Innosa, obrońca Dziecięcia Innosa"
              >
                <p>
                  Avatar Innosa to postać monumentalna w każdym tego słowa
                  znaczeniu — zarówno dosłownie (jest znacznie większy od
                  zwykłego człowieka), jak i w przenośni. Za jego ironicznym,
                  często wulgarnym słownictwem, kryje się istota o boskiej mocy
                  i pradawnej mądrości. Przy pierwszym spotkaniu, nie stroni od
                  uszczypliwości:
                </p>

                <Quote>
                  <p>
                    „Mędrcy i niektóre kobiety powiadają, że rozmiar nie jest
                    najważniejszy. Ale zaspokoję twoją ciekawość."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Twoja wiara wprost mnie oślepia i odejmuje mi mowę. Coś mi
                    się wydaje, że świat śmiertelników już całkiem zdegenerował,
                    skoro Innos nie mógł znaleźć lepszego kandydata na
                    Wybrańca."
                  </p>
                </Quote>

                <p>
                  Avatar nie zawsze był boskim posłańcem. Otwarcie przyznaje, że
                  kiedyś był zwykłym człowiekiem — a nawet Wybrańcem, podobnie
                  jak główny bohater:
                </p>

                <Quote>
                  <p>
                    „Ja już tego wszystkiego zaznałem. W moim poprzednim życiu
                    także byłem... Wybrańcem."
                  </p>
                </Quote>
              </CharacterCard>

              {/* ===== SYN INNOSA ===== */}
              <CharacterCard
                id="syn-innosa"
                name="Syn Innosa"
                role="Bóstwo — syn boga Innosa, strzeżony przez Pradawnych"
              >
                <p>
                  Postać znana początkowo jako „Dziwny człowiek" to w
                  rzeczywistości istota o boskiej naturze — syn samego Innosa.
                  Mówi zagadkami i metaforami, które trudno zrozumieć
                  śmiertelnemu umysłowi:
                </p>

                <Quote>
                  <p>
                    „Jestem prochem zrodzonym z potęgi mego Ojca. Jestem
                    początkiem i końcem jego walki..."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „To, co oczywiste często umyka ludzkim spojrzeniom.
                    Śmiertelnicy widzą tylko to, co chcą ujrzeć."
                  </p>
                </Quote>

                <p>
                  Jego istnienie jest zarówno darem, jak i przekleństwem. To
                  właśnie on był powodem zdrady Uriziela i był strzeżony przez
                  Pradawnych:
                </p>

                <Quote>
                  <p>
                    „To mnie strzegli Pradawni. To ja stałem się przyczyną ich
                    zguby i zdrady Uriziela."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „To ja doprowadziłem do śmierci tysięcy niewinnych istnień.
                    Jestem przekleństwem mego Ojca..."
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
