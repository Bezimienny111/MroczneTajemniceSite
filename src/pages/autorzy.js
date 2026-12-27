import Layout from "@theme/Layout";
import styles from "./autorzy.module.css";

const poziomkazTeam = [
  {
    name: "Siekacz",
    role: "Szef projektu, Reżyseria, Skrypty, Grafika 2D, Level Design",
  },
  { name: "Shergar", role: "Reżyseria, Skrypty, Grafika 2D, Level Design" },
  { name: "Zdunek", role: "Reżyseria, Grafika 3D, Level Design, Filmy" },
  { name: "Fenix", role: "Skrypty" },
  { name: "Ojciec Redaktor", role: "Skrypty, Level Design, Filmy, Muzyka" },
  { name: "Lord Michał VIII", role: "Skrypty" },
  { name: "Bruce", role: "Korekta" },
  { name: "Elvans", role: "Grafika 3D" },
  { name: "Drow", role: "Grafika 2D" },
  { name: "Som3", role: "Grafika 2D" },
  { name: "BroV@r", role: "Filmy (credits)" },
  { name: "Dreamerion", role: "Muzyka" },
  { name: "VZP", role: "Muzyka" },
];

const poziomkazTesterzy =
  "Avertheme, Drow, Fenix, Ghorri, HerrFlick, Inez, Jandułka_Jamkonorek, Kerht, Lares, Luk_asz, Lukis17, Marcel, Śmierć, Vhailor, Vierzba, Wujek Herr Flicka";

const poziomkazTesterzyDubbingu =
  "Adi1993, BroV@R, Bradock, Bruce, DonGringo, Dreamerion, Dreyhal, GornSnk, Marzec, Mecin, Patryk.nowy88, Radixxx, Varrok, Xardas22, Zsuetam";

const beziTeam = [
  {
    category: "Twórca",
    members: [
      {
        name: "Bezimienny111",
        role: "Pomysłodawca, skrypty, spacer, fabuła i dialogi",
      },
    ],
  },
  {
    category: "Zespół projektowy",
    members: [
      {
        name: "Deetom554",
        role: "Członek zespołu projektowego, tester, autor solucji",
      },
      { name: "Delph", role: "Członek zespołu projektowego, tester" },
      {
        name: "Paweu",
        role: "Członek zespołu projektowego, tester, autor solucji",
      },
      {
        name: "Nirray",
        role: "Animacje, skrypty, wsparcie merytoryczne, grafiki i modele 3D",
        website: { url: "https://sanguine.pl/", label: "sanguine.pl" },
      },
      { name: "Domincn", role: "Członek zespołu projektowego, tester" },
      {
        name: "Boris",
        role: "Korekta dialogów, opracowanie części wątków fabularnych",
      },
    ],
  },
  {
    category: "Wsparcie programistyczne",
    members: [
      {
        name: "GnomoslaQ",
        role: "Biblioteka rozszerzająca możliwości silnika gry",
      },
      {
        name: "fyryNy",
        role: "Biblioteka rozszerzająca możliwości silnika gry, autor G1BetterInventory i G1Fixes, grafika menu statystyk, wsparcie merytoryczne",
      },
    ],
  },
  {
    category: "3D i Grafika",
    members: [
      { name: "Wogor", role: "Modele 3D, tekstury i światy 3D" },
      { name: "31.", role: "Grafika menu, ekranów ładowania i logo" },
    ],
  },
  {
    category: "Pomysłodawcy i korekty",
    members: [
      { name: "Wagon", role: "Pomysły fabularne: wątek Kosiarza" },
      { name: "Iza", role: "Testerka, pomysły fabularne, balans" },
      { name: "MasqueradeBreaker", role: "Wsparcie w korekcie tekstów" },
    ],
  },
  {
    category: "Wsparcie merytoryczne",
    members: [
      { name: "Buzka", role: "Wsparcie merytoryczne" },
      { name: "Sebastian.", role: "Wsparcie merytoryczne, menu craftingu" },
      { name: "Splash", role: "Wsparcie merytoryczne" },
      { name: "Boguś", role: "Wsparcie merytoryczne" },
    ],
  },
  {
    category: "Pozostałe",
    members: [{ name: "Mathev", role: "Zasoby moda Runą i Mieczem" }],
  },
];

const beziTesters = [
  "MALT",
  "Baniu34",
  "KamiloS",
  "Punek i Unan (@PunaLive)",
  "Hexen",
  "Nimteo",
  "Ahain",
  "Qłaczek",
  "Vezok",
  "Letor",
  "Robertboanerges",
  "Air1Fire",
  "Bartuuuuuus",
  "Fenix",
  "Kucista",
  "Dorlay",
  "InfinityPotato",
  "Bezi404",
  "Istis",
  "Tulio",
  "Krzysiek3",
  "Micciu",
];

const musicAndPlugin = [
  {
    name: "Kacper Dobies",
    role: "Muzyka do nowego świata Uriziela",
    website: { url: "https://youtu.be/Ym5cCadEYt0", label: "Posłuchaj na YouTube" },
  },
  {
    name: "SilverOreTeam",
    role: "Stworzenie pluginu zBassMusic",
    website: { url: "https://silveroreteam.pl/pl", label: "silveroreteam.pl" },
  },
];

const beziVoiceCast = [
  { name: "Boris", role: "Bezimienny i Ugh-Zan (ork)" },
  { name: "Krzysztof Czekajło", role: "Komar", youtubeHandle: "Enziak__YouTube" },
  { name: "Dawid Szkafarak", role: "Wąż", youtubeHandle: "EL_JAAAH" },
  { name: "Wogor", role: "Wogor" },
  { name: "Vezok", role: "Vezok" },
  { name: "Letor", role: "Letor", youtubeHandle: "LETORMusic" },
  { name: "Punek i Unan", role: "Punek i Unan", youtubeHandle: "PunaLive" },
  { name: "Jakes", role: "Alan", youtubeHandle: "Jakes_" },
  { name: "Johnny „Nexos” Oraczewski", role: "Miguel", twitchHandle: "nexos" },
  { name: "Karczmarz", role: "Rączka i Gestath", youtubeHandle: "Karczmarz" },
  { name: "Wagon", role: "Kosiarz", youtubeHandle: "Wagon" },
  {
    name: "Bezimienny111",
    role: "Rhobertus, Kryształowy Golem, Paweu, Delph i Lou",
    youtubeHandle: "Bezimienny111",
  },
  { name: "Domincn", role: "Dominic" },
  { name: "Mathev", role: "Mathev" },
  {
    name: "Chrząszcz Trzcinowy",
    role: "Chrząszczu",
    youtubeHandle: "chrzaszcztrzcinowy5035",
  },
  { name: "Dreamerion", role: "Snow i Servin" },
  { name: "Bartuuuuuus", role: "Scatty", twitchHandle: "bartuuuuuus" },
  { name: "BaconStrips", role: "Baal Netbek", twitchHandle: "mr_bacon_strips" },
];

function CreditRows({ members }) {
  return members.map(({ name, role, website, youtubeHandle, twitchHandle }) => (
    <div key={name} className={styles.gridRow}>
      <div>
        {name}
        {website && (
          <a className={styles.creditLink} href={website.url}>
            {website.label}
          </a>
        )}
        {youtubeHandle && (
          <a
            className={styles.creditLink}
            href={`https://www.youtube.com/@${youtubeHandle}`}
            aria-label={`@${youtubeHandle} na YouTube`}
          >
            @{youtubeHandle}
          </a>
        )}
        {twitchHandle && (
          <a
            className={styles.creditLink}
            href={`https://www.twitch.tv/${twitchHandle}`}
          >
            {twitchHandle} na Twitchu
          </a>
        )}
      </div>
      <span>{role}</span>
    </div>
  ));
}

function TeamTable({ title, subtitle, members, extraSections, videoSrc }) {
  return (
    <div className={styles.tableWrapper}>
      <h2 className={styles.tableTitle}>{title}</h2>
      <p className={styles.tableSubtitle}>{subtitle}</p>
      <div className={styles.gridHeader}>
        <span>Imię / Nick</span>
        <span>Rola</span>
      </div>
      <CreditRows members={members} />
      {extraSections &&
        extraSections.map((section, i) => (
          <div key={i} className={styles.extraSection}>
            <div className={styles.categoryLabel}>{section.label}</div>
            <p className={styles.commaList}>{section.content}</p>
          </div>
        ))}
      {videoSrc && (
        <div className={styles.videoSection}>
          <div className={styles.categoryLabel}>Dubbing</div>
          <p className={styles.commaList}>Do obejrzenia na filmiku poniżej</p>
          <video className={styles.creditsVideo} controls>
            <source src={videoSrc} type="video/mp4" />
            Twoja przeglądarka nie wspiera odtwarzania wideo.
          </video>
        </div>
      )}
    </div>
  );
}

function CategorizedTeam({ title, subtitle, categories }) {
  return (
    <div className={styles.tableWrapper}>
      <h2 className={styles.tableTitle}>{title}</h2>
      <p className={styles.tableSubtitle}>{subtitle}</p>
      <div className={styles.gridHeader}>
        <span>Imię / Nick</span>
        <span>Rola</span>
      </div>
      {categories.map(({ category, members }) => (
        <section key={category} className={styles.categoryBlock}>
          <h3 className={styles.categoryLabel}>{category}</h3>
          <CreditRows members={members} />
        </section>
      ))}
      <section className={styles.categoryBlock}>
        <h3 className={styles.categoryLabel}>Testerzy</h3>
        <ul className={styles.testerList}>
          {beziTesters.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>
      <section className={styles.categoryBlock}>
        <h3 className={styles.categoryLabel}>Muzyka i plugin</h3>
        <CreditRows members={musicAndPlugin} />
      </section>
      <section className={styles.categoryBlock}>
        <h3 className={styles.categoryLabel}>Dubbing</h3>
        <div className={styles.gridHeader}>
          <span>Nick</span>
          <span>Postacie</span>
        </div>
        <CreditRows members={beziVoiceCast} />
      </section>
    </div>
  );
}

export default function Autorzy() {
  return (
    <Layout
      title="Autorzy modyfikacji"
      description="Autorzy modyfikacji Mroczne Tajemnice i Mroczne Tajemnice 2.5"
    >
      <div className={styles.pageWrapper}>
        <div className={styles.container}>
          <h1 className={styles.title}>Autorzy modyfikacji</h1>
          <div className={styles.tablesRow}>
            <TeamTable
              title={
                <>
                  The PoziomkaZ
                  <span
                    className={styles.secretZ}
                    onClick={() =>
                      (window.location.href = "/o-mt/SekretnaKomnata_1")
                    }
                    role="link"
                    tabIndex={-1}
                  />
                </>
              }
              subtitle="Autorzy oryginalnych Mrocznych Tajemnic"
              members={poziomkazTeam}
              extraSections={[
                { label: "Testerzy", content: poziomkazTesterzy },
                {
                  label: "Testerzy Dubbingu",
                  content: poziomkazTesterzyDubbingu,
                },
              ]}
              videoSrc="/img/video/credits.mp4"
            />
            <CategorizedTeam
              title="Zespół Bezimiennego111"
              subtitle="Mroczne Tajemnice 2.5"
              categories={beziTeam}
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}
