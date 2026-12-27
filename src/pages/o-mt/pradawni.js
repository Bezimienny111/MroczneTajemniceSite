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

export default function Pradawni() {
  const sections = [
    { id: "wstep", label: "Wstęp" },
    { id: "kenudz", label: "Ken'Udz" },
    { id: "algirion", label: "Algirion Tas an'Dar" },
    { id: "sheerghar", label: "Sheer'Ghar" },
    { id: "fladnag", label: "Flad'Nag" },
    { id: "eline", label: "Eli'Ne" },
    { id: "horgan", label: "Horgan" },
    { id: "khan", label: "Khan" },
    { id: "balaiareth", label: "Balaiareth" },
  ];

  const { activeId, handleTocClick } = useTocHighlight(sections);

  return (
    <Layout title="Pradawni" description="Pradawni w Mrocznych Tajemnicach">
      <div className={styles.pageWrapper}>
        <div className={styles.container}>
          <h1 className={styles.title}>Pradawni</h1>
          <p className={styles.subtitle}>
            Frakcja Pradawnych w Mrocznych Tajemnicach
          </p>
          <p className={styles.headerQuote}>
            „Siła i Honor, wojowniku."
            <span className={styles.headerQuoteSource}>
              — Sheer'Ghar
              <button
                className={styles.playButton}
                onClick={() =>
                  new Audio("/Sounds/INFO_SHEER_EXIT_13_00.WAV").play()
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
              {/* ===== WSTĘP ===== */}
              <div id="wstep">
                <h2 className={styles.sectionTitle}>Wstęp</h2>
              </div>

              <p>
                Pradawni to strażnicy Wiecznego Płomienia Innosa — starożytny
                zakon wojowników i magów, który od setek lat żyje w ukryciu,
                niewidziany przez świat śmiertelników. Ich historia sięga
                czasów, gdy na tych ziemiach rządziło nienazwane zło — i to oni
                je pokonali.
              </p>

              <p>Lecz pięć wieków temu, powróciło nowe zagrożenie.</p>

              <Quote source="Algirion Tas an'Dar">
                <p>
                  „Przed pięcioma wiekami powróciła na te ziemie potężna armia
                  orków dowodzona przez pięciu braci-szamanów. Pradawni i
                  zastępy paladynów Innosa stawili czoła tej potędze. Niestety,
                  na to wszystko wmieszał się sam Beliar. Pan Mroku wysłał hordy
                  swych nieumarłych sług, którym przewodził potężny Czarny
                  Arcymag."
                </p>
              </Quote>

              <p>
                Walczyli do końca, lecz przeważające siły wroga zmusiły Ken'Udza
                do decyzji, która do dziś dzieli zakon od środka — rozkazu
                odwrotu i zapieczętowania portalu prowadzącego do świątyni.
              </p>

              <Quote source="Algirion Tas an'Dar">
                <p>
                  „Paladyni Innosa ofiarnie walczyli do końca dając nam czas na
                  ocalenie. W ostatniej chwili zapieczętowaliśmy magicznie
                  portal prowadzący do świątyni."
                </p>
              </Quote>

              <p>
                Od tamtej pory, Pradawni siedzą w świątyni — potężni,
                nieśmiertelni, ukryci przed światem. Pierwszym śmiertelnikiem,
                który zdołał sforsować Strażnika Portalu i dotrzeć do tej
                konsekrowanej twierdzy, jest gracz.
              </p>

              {/* ===== KEN'UDZ ===== */}
              <CharacterCard
                id="kenudz"
                name="Ken'Udz"
                role="Wielki Mistrz Konsekracji — Przywódca Pradawnych"
              >
                <p>
                  Ken'Udz jest człowiekiem, który dźwiga ciężar pięciuset lat
                  odpowiedzialności — i każdym gestem daje to odczuć. Władczy do
                  granic chłodu, mierzący każde słowo i każdą chwilę jak zasoby
                  na wojnie. Nie marnuje czasu na uprzejmości.
                </p>

                <Quote>
                  <p>
                    „Nie pozwoliłem ci zabierać głosu. Jeżeli jeszcze raz
                    odezwiesz się nie pytany, to będą to ostatnie słowa w twoim
                    marnym życiu."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Dotarłeś aż tutaj śmiertelniku, bo taka była moja wola.
                    Jesteś więc na mojej łasce."
                  </p>
                </Quote>

                <p>
                  Określa siebie tytułami, które są zarazem funkcją i credo:
                  Wielki Mistrz Konsekracji, Ostatni Płomień Zagłady, Miecz
                  Przeznaczenia. To nie jest poza — to rzeczywiście ten człowiek
                  utrzymał zakon w całości przez wieki.
                </p>

                <Quote>
                  <p>
                    „To ja jestem Ostatnim Płomieniem Zagłady, który strawi i
                    pochłonie wszystkich nieprzyjaciół Pana Ognia!"
                  </p>
                </Quote>

                <p>
                  Ma wobec każdego wchodzącego w ich krąg ściśle określony plan.
                  Ci, którzy dowiodą swojej wartości, mogą oczekiwać czegoś
                  więcej, niż tylko przeżycia. Ci, którzy zdradzą — zastaną w
                  świątyni jedynie śmierć.
                </p>
              </CharacterCard>

              {/* ===== ALGIRION TAS AN'DAR ===== */}
              <CharacterCard
                id="algirion"
                name="Algirion Tas an'Dar"
                role="Pierwszy Arcymag — Kronikarz, nauczyciel, strażnik wiedzy"
              >
                <p>
                  Algirion jest prawdopodobnie najinteligentniejszą postacią w
                  świątyni — i doskonale o tym wie. Cięty, ironiczny,
                  bezceremonialny. Mówi szybko, oczekuje słuchania i nie znosi
                  bycia przerywanym.
                </p>

                <Quote>
                  <p>
                    „Jeżeli jeszcze raz mi przerwiesz, to wyrwę ci język i
                    zrobię sobie z niego wkładki do butów. Czy wyraziłem się
                    wystarczająco zrozumiale?"
                  </p>
                </Quote>

                <p>
                  To on jako pierwszy wyjaśnia przybyszowi historię Pradawnych,
                  historię świątyni i zasady panujące w jej murach. Robi to z
                  precyzją wykładowcy i sarkazmem kogoś, kto zbyt wiele razy
                  musiał tłumaczyć oczywistości.
                </p>

                <Quote>
                  <p>
                    „Wykazujesz obecność szczątkowej inteligencji. A to bardzo
                    rzadka przywara wśród współczesnych ludzi."
                  </p>
                </Quote>

                <p>
                  Mimo pozornej surowości — Algirion działa w imieniu Ken'Udza i
                  to właśnie on otwiera przed godnym śmiertelnikiem drzwi do
                  Drogi Siedmiu Kroków. Pod tą ironiczną fasadą kryje się ktoś,
                  kto wciąż wierzy, że właściwy człowiek może zmienić losy
                  zakonu.
                </p>
              </CharacterCard>

              {/* ===== SHEER'GHAR ===== */}
              <CharacterCard
                id="sheerghar"
                name="Sheer'Ghar"
                role="Mistrz Miecza — Strażnik Drogi, nauczyciel walki"
              >
                <p>
                  Sheer'Ghar jest oszczędny w słowach, ale hojny w ciosach. Dla
                  niego rozmowa to jedynie wstęp do walki — jedynego języka,
                  który szanuje.
                </p>

                <Quote>
                  <p>
                    „Twój oddech zdradza strach śmiertelniku. Cuchniesz strachem
                    i starymi onucami."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Wszedłeś na drogę chwały i męstwa. Ale musisz poznać czym
                    jest honor prawdziwego wojownika."
                  </p>
                </Quote>

                <p>
                  Nie atakuje z nienawiści — atakuje, bo taka jest jego metoda
                  nauczania. Jedynym egzaminem, który uznaje — jest starcie
                  twarzą w twarz.
                </p>

                <Quote>
                  <p>
                    „Skoro tak, niech Innos rozstrzygnie, który z nas jest
                    godzien przelać za niego krew!"
                  </p>
                </Quote>

                <p>
                  Ci, którym uda się zdobyć jego uznanie, znajdą w nim jednego z
                  najlepszych mistrzów miecza, których mogą napotkać.
                </p>
              </CharacterCard>

              {/* ===== FLAD'NAG ===== */}
              <CharacterCard
                id="fladnag"
                name="Flad'Nag"
                role="Zaklinacz Kryształów — Mag, strażnik kryształów, asceta"
              >
                <p>
                  Flad'Nag to postać trudna w kontakcie — fanatyczny, obrażający
                  się na każdy przejaw braku szacunku dla świętości miejsca i
                  wiary, oddany studiom ponad wszelkie relacje z ludźmi. Ma
                  ostry język i nie zawaha się użyć go jako broni.
                </p>

                <Quote>
                  <p>„Tak, życie to przekleństwo bogów..."</p>
                </Quote>

                <Quote>
                  <p>
                    „Nie interesuje mnie twoja ludzka identyfikacja. Interesuje
                    mnie tylko to, co ty tutaj robisz!"
                  </p>
                </Quote>

                <p>
                  Zakazuje wstępu każdemu, kto nie okazuje wystarczającego
                  szacunku dla dogmatów Innosa.
                </p>

                <Quote>
                  <p>
                    „Droga to oświecenie i łaska Innosa. Nie widzę w tobie
                    poszanowania dla naszych dogmatów i świętych symboli."
                  </p>
                </Quote>

                <p>
                  Jednak Ken'Udz sam przyznaje, że Flad'Nag kryje w sobie coś
                  głębszego — „w szaleństwie Flad'Naga iskrę zrozumienia". Ci,
                  którzy zdołają dotrzeć za tę fasadę fanatyzmu, mogą odkryć
                  znacznie więcej.
                </p>
              </CharacterCard>

              {/* ===== ELI'NE ===== */}
              <CharacterCard
                id="eline"
                name="Eli'Ne"
                role="Córa Ognia — Opiekunka Ostrokłów, jedyna kobieta wśród Pradawnych"
              >
                <p>
                  Eli'Ne jest jedyną kobietą w zakonie i w pełni zdaje sobie z
                  tego sprawę — zarówno jeśli chodzi o władzę, którą to daje,
                  jak i pewne komplikacje. Rozmowna, żywiołowa, zdolna do
                  gwałtownych zmian nastroju. W jednej chwili uwodzi, w
                  następnej grozi śmiercią.
                </p>

                <Quote>
                  <p>
                    „Już tak dawno nie miałam ludzkiego mężczyzny... Gdyby ta
                    cholerna woda znowu nie zamarzła, to przynajmniej bym się
                    trochę umyła na taką okazję."
                  </p>
                </Quote>

                <Quote>
                  <p>
                    „Ken'Udz zakazał mi obcowania ze śmiertelnikami. Bo żaden z
                    nich do tej pory nie przeżył mojego... uniesienia."
                  </p>
                </Quote>

                <p>
                  Pod tą prowokującą powierzchownością, kryje się jednak ktoś o
                  głębokiej i poważnej misji. Poświęciła całe swoje długie życie
                  ochronie wymarłego gatunku — Ostrokłów — i nosi w sobie
                  poczucie winy za to, czego nie zdołała ocalić.
                </p>

                <Quote>
                  <p>
                    „Poświęciłam całe życie, aby nie dopuścić do zagłady tych
                    wspaniałych stworzeń."
                  </p>
                </Quote>

                <p>
                  Jej wiedza o magii przyrody i rytuałach jest unikalna nawet
                  wśród Pradawnych. Skrywa też pewną dawną sprawę zemsty, którą
                  wciąż czeka na dopełnienie.
                </p>
              </CharacterCard>

              {/* ===== HORGAN ===== */}
              <CharacterCard
                id="horgan"
                name="Horgan"
                role="Strażnik Portalu — Strażnik wejścia do świątyni"
              >
                <p>
                  Horgan to żołnierz. Nie filozofuje, nie negocjuje — wykonuje
                  rozkazy z absolutną lojalnością wobec Ken'Udza i wiary w
                  Innosa.
                </p>

                <Quote>
                  <p>
                    „Ken'Udz pozwolił ci przejść przez Portal, śmiertelniku.
                    Niech Innos strzeże cię przed mrokiem Beliara."
                  </p>
                </Quote>

                <Quote>
                  <p>„Nikt nie opuści świątyni bez zgody Ken'Udza."</p>
                </Quote>

                <p>
                  Lojalny do granic ślepego posłuszeństwa. Tych, którzy działają
                  przeciw interesom świątyni, niszczy bez ostrzeżenia i bez
                  żalu.
                </p>
              </CharacterCard>

              {/* ===== KHAN ===== */}
              <CharacterCard
                id="khan"
                name="Khan"
                role="Wojownik — Starszy wojownik, instruktor"
              >
                <p>
                  Khan to człowiek prostych przyjemności i jasnych priorytetów:
                  walka, trening, porządny trunek. W świątyni z tymi ostatnimi
                  jest krucho — i to właśnie stanowi jego największą życiową
                  bolączkę od wielu lat.
                </p>

                <Quote>
                  <p>„Każdą chwilę poświęcam na doskonalenie sztuki walki."</p>
                </Quote>

                <Quote>
                  <p>
                    „Ken'Udz wprowadził prohibicję na, jak on to określił:
                    napoje wyskokowe i ogłupiacze umysłu, czyli wszelakie ziele
                    do palenia."
                  </p>
                </Quote>

                <p>
                  Pod prostolinijną fasadą kryje się jednak ktoś o głębszym
                  spojrzeniu. Należy do tych, którzy nie do końca pogodzili się
                  z decyzją Ken'Udza o odwrocie z tamtej bitwy sprzed wieków.
                </p>

                <Quote>
                  <p>
                    „Jak mam szanować kogoś, kto rozkazał nam uciekać z pola
                    bitwy? Bitwy, na której umierali nasi przyjaciele i bracia
                    bo walczyli do końca, żeby ocalić nasze tyłki."
                  </p>
                </Quote>

                <p>
                  Mówi to cicho i tylko tym, którym ufa — bo „Ken'Udzowi w twarz
                  by tego nie powiedział".
                </p>
              </CharacterCard>

              {/* ===== BALAIARETH ===== */}
              <CharacterCard
                id="balaiareth"
                name="Balaiareth"
                role="Zdrajca — Pradawny, uczeń Uriziela"
              >
                <p>
                  Balaiareth jest Pradawnym z zewnętrznymi pozorami lojalności —
                  spokojny, racjonalny, skłonny do otwartości. Jako jeden z
                  niewielu, w zakonie mówi wprost o swoich wątpliwościach wobec
                  Ken'Udza.
                </p>

                <Quote>
                  <p>„Nie będę ci utrudniał życia. Dam ci proste zadanko."</p>
                </Quote>
              </CharacterCard>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
