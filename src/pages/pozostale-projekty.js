import { useState } from "react";
import Layout from "@theme/Layout";
import cards from "./pluginy-union.module.css";
import styles from "./pozostale-projekty.module.css";

const projects = [
  {
    title: "Pluginy Gothic 3 Adanos engine",
    releases: [
      {
        name: "Adanos Core",
        repository: "Adanos-Core",
        tag: "v0.1.23",
        description:
          "Biblioteka główna odpowiedzialna za ładowanie wtyczek, wspólne menu ustawień F6 oraz obsługę języków.",
      },
      {
        name: "VobLocator",
        repository: "Adanos-VobLocator",
        tag: "v0.1.4",
        description:
          "Wyświetla ikony przedmiotów, roślin, skrzyń, NPC i zwłok bezpośrednio w świecie gry.",
      },
      {
        name: "ItemMap",
        repository: "Adanos-ItemMap",
        tag: "v0.1.9",
        description:
          "Interaktywna mapa przedmiotów z filtrami, wyznaczaniem celu i złotym śladem prowadzącym do niego.",
      },
      {
        name: "ExperienceBar",
        repository: "Adanos-ExperienceBar",
        tag: "v0.1.3",
        description:
          "Dodaje pasek doświadczenia, aktualny poziom bohatera i liczbę dostępnych punktów nauki.",
      },
      {
        name: "UIUtilities",
        repository: "Adanos-UIUtilities",
        tag: "v0.1.2",
        description:
          "Wyświetla wartości liczbowe zdrowia, many i wytrzymałości bohatera oraz zdrowia zaznaczonego NPC.",
      },
      {
        name: "AutoQuickLoot",
        repository: "Adanos-AutoQuickLoot",
        tag: "v0.1.2",
        description:
          "Umożliwia szybkie i automatyczne zbieranie przedmiotów z otoczenia z konfigurowalnym zasięgiem i filtrami.",
      },
      {
        name: "TimeMultiplier",
        repository: "Adanos-TimeMultiplier",
        tag: "v0.1.1",
        description:
          "Pozwala przyspieszyć tempo gry nawet dwukrotnie za pomocą jednego skrótu klawiszowego.",
      },
      {
        name: "FPS",
        repository: "Adanos-FPS",
        tag: "v0.1.3",
        description:
          "Wyświetla liczbę klatek na sekundę oraz opcjonalne statystyki wykorzystania procesora, karty graficznej i pamięci.",
      },
    ],
  },
  { title: "Pluginy Risen 1", releases: [] },
  { title: "Pluginy Risen 2", releases: [] },
  { title: "OldGamesWrapper", releases: [] },
  {
    title: "Football Manager 08 Extended",
    releases: [
      {
        name: "Launcher",
        repository: "FM08-Extended",
        prefix: "launcher-",
        tag: "launcher-v0.1.0",
        preview: true,
        description:
          "Launcher pozwala ustawić rozdzielczość i tryb wyświetlania gry oraz zmienić limity zmian i liczbę rezerwowych. Działa niezależnie od aktualizacji bazy danych.",
      },
      {
        name: "Baza danych (DB)",
        repository: "FM08-Extended",
        prefix: "db-",
        tag: "db-2026-27-v0.26.0",
        preview: true,
        description:
          "Baza na sezon 2026/27 aktualizuje składy, transfery i profile zawodników w Football Managerze 2008. Wybierz ją przy rozpoczynaniu nowej kariery.",
      },
    ],
  },
  { title: "GD3X11 AIBeziSlopVersion", releases: [] },
  {
    title: "Pluginy Gothic Bezi&AI",
    releases: [
      {
        name: "IAI",
        repository: "IAI",
        tag: "v0.2.0",
        description:
          "Plugin usprawnia zachowanie przeciwników w walce. Magowie lepiej ustawiają się do rzucania zaklęć, a ścigające gracza postacie sprawniej pokonują przeszkody.",
      },
      {
        name: "MiniExtItemView",
        repository: "MiniExtItemView",
        tag: "v0.1.0",
        description:
          "Plugin zawija długie opisy przedmiotów w ekwipunku i wyśrodkowuje ich podgląd. Zachowuje oryginalne kolory i wartości statystyk.",
      },
    ],
  },
];

async function fetchReleases(repository, perPage) {
  const url = `https://api.github.com/repos/Bezimienny111/${repository}/releases?per_page=${perPage}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error("GitHub API");
  const entries = await response.json();
  return entries.sort((a, b) => b.published_at.localeCompare(a.published_at));
}

function ReleaseRow({ release, entries }) {
  const [expanded, setExpanded] = useState(false);
  const { name, repository, description, prefix = "" } = release;
  const latest = entries?.find((entry) => entry.tag_name.startsWith(prefix));
  const tag = latest?.tag_name ?? release.tag;
  const preview = latest?.prerelease ?? release.preview;
  const version = tag.match(/(?:^|-)v?(\d+(?:\.\d+)+)$/)?.[1] ?? tag;
  const repositoryUrl = `https://github.com/Bezimienny111/${repository}`;
  const releasesUrl = `${repositoryUrl}/releases`;
  const descriptionId = `opis-${prefix}${repository}`;

  return (
    <>
      <tr>
        <td>
          <button
            type="button"
            className={styles.projectName}
            aria-expanded={expanded}
            aria-controls={descriptionId}
            onClick={() => setExpanded(!expanded)}
          >
            {name}
          </button>
        </td>
        <td>
          <a
            href={`${releasesUrl}/tag/${encodeURIComponent(tag)}`}
            aria-label={`Wersja ${version} – ${name}`}
          >
            {version}
          </a>
          {preview && <small className={styles.preview}>Preview</small>}
          {entries && !latest && (
            <small className={styles.preview}>Ostatnio znana</small>
          )}
        </td>
        <td>
          <a href={releasesUrl} aria-label={`Wydania ${name} na GitHubie`}>
            GitHub
          </a>
        </td>
      </tr>
      <tr id={descriptionId} hidden={!expanded}>
        <td colSpan={3} className={styles.description}>
          {description}{" "}
          <a href={repositoryUrl} aria-label={`Repozytorium ${name} na GitHubie`}>
            Repozytorium
          </a>
        </td>
      </tr>
    </>
  );
}

export default function PozostaleProjekty() {
  const [versions, setVersions] = useState({});

  function loadVersions(releases) {
    const repositories = new Set(releases.map((release) => release.repository));
    for (const repository of repositories) {
      if (repository in versions) continue;
      const hasSeries = releases.some(
        (release) => release.repository === repository && release.prefix,
      );
      setVersions((previous) => ({ ...previous, [repository]: null }));
      fetchReleases(repository, hasSeries ? 100 : 1)
        .catch(() => [])
        .then((entries) => {
          setVersions((previous) => ({ ...previous, [repository]: entries }));
        });
    }
  }

  return (
    <Layout title="Pozostałe Projekty">
      <main className={cards.mainContent}>
        <div className={cards.headerBox}>
          <h1 className={cards.pageTitle}>Pozostałe Projekty</h1>
        </div>
        <div className={styles.grid}>
          {projects.map(({ title, releases }) => (
            <details
              key={title}
              name="pozostale-projekty"
              className={cards.card}
              onToggle={(event) => {
                if (event.currentTarget.open) loadVersions(releases);
              }}
            >
              <summary className={cards.cardTitle}>{title}</summary>
              <table aria-label={title}>
                <thead>
                  <tr>
                    <th scope="col">Nazwa</th>
                    <th scope="col">Najnowsza wersja</th>
                    <th scope="col">Wydania</th>
                  </tr>
                </thead>
                <tbody>
                  {releases.map((release) => (
                    <ReleaseRow
                      key={`${release.repository}-${release.prefix ?? ""}`}
                      release={release}
                      entries={versions[release.repository]}
                    />
                  ))}
                  {releases.length === 0 && (
                    <tr>
                      <td colSpan={3}>Brak wpisów.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </details>
          ))}
        </div>
      </main>
    </Layout>
  );
}
