import Layout from "@theme/Layout";
import styles from "./wsparcie.module.css";
import useTocHighlight from "../hooks/useTocHighlight";

const sectionStyle = {
  marginBottom: "2.5rem",
};

const h2Style = {
  fontSize: "1.45rem",
  fontWeight: 700,
  color: "#f0c060",
  marginBottom: "1rem",
  marginTop: "2rem",
  borderBottom: "1px solid rgba(122,74,30,0.4)",
  paddingBottom: "0.4rem",
};

const h3Style = {
  fontSize: "1.1rem",
  fontWeight: 700,
  color: "#c8a87a",
  marginBottom: "0.6rem",
  marginTop: "1.4rem",
};

const noteStyle = {
  background: "rgba(122,74,30,0.15)",
  border: "1px solid rgba(200,168,122,0.35)",
  borderRadius: "8px",
  padding: "0.8rem 1.2rem",
  margin: "1rem 0",
  color: "#e8d5b0",
  fontSize: "0.93rem",
  lineHeight: 1.65,
};

const warnStyle = {
  background: "rgba(160,60,30,0.18)",
  border: "1px solid rgba(240,100,60,0.45)",
  borderRadius: "8px",
  padding: "0.8rem 1.2rem",
  margin: "1rem 0",
  color: "#f0c060",
  fontSize: "0.93rem",
  lineHeight: 1.65,
};

const hintBoxStyle = {
  background: "rgba(20,10,5,0.6)",
  border: "1px solid rgba(122,74,30,0.5)",
  borderRadius: "8px",
  padding: "0.8rem 1.2rem",
  margin: "0.5rem 0 1rem 0",
  color: "#c8a87a",
  fontSize: "0.9rem",
  lineHeight: 1.6,
};

const imgStyle = {
  borderRadius: "8px",
  margin: "0.8rem 0",
  maxWidth: "100%",
  border: "1px solid rgba(122,74,30,0.5)",
};

const linkStyle = {
  color: "#f0c060",
  textDecoration: "underline",
  textUnderlineOffset: "2px",
};

const dividerStyle = {
  height: "1px",
  background: "linear-gradient(90deg, transparent, #7a4a1e, transparent)",
  margin: "2rem 0",
};


export default function PomocTechniczna() {
  const sections = [
    { id: "g1g2-instalacja", label: "Gothic 1 i Gothic 2: Noc Kruka" },
    { id: "g1g2-steam", label: "Wybór wersji na Steam", indent: true },
    { id: "g1g2-union", label: "Instalacja Uniona", indent: true },
    { id: "g1g2-problemy", label: "Problemy z instalacją", indent: true },
    { id: "g1g2-workshop", label: "Wersja Workshop", indent: true },
    { id: "g1g2-vcpp", label: "Biblioteka Visual C++", indent: true },
    { id: "g1g2-dx", label: "Problemy z grafiką i DirectX", indent: true },
    { id: "g1g2-pluginy", label: "Instalacja pluginów Union", indent: true },
    { id: "g3-instalacja", label: "Gothic 3" },
    { id: "g3-jezyk", label: "Język gry", indent: true },
    { id: "g3-steam", label: "Wybór wersji na Steam", indent: true },
    { id: "g3-patche", label: "Aktualizacje i patche", indent: true },
  ];

  const { activeId, handleTocClick } = useTocHighlight(sections);

  return (
    <Layout
      title="Pomoc Techniczna"
      description="Pomoc techniczna dotycząca gier Gothic 1, Gothic 2 i Gothic 3"
    >
      <div className={styles.pageWrapper}>
        <div className={styles.container} style={{ maxWidth: "1200px" }}>
          <h1 className={styles.title}>Pomoc Techniczna</h1>
          <p className={styles.subtitle}>
            Pomoc techniczna dotycząca gier Gothic 1, Gothic 2 i Gothic 3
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

            {/* ── GOTHIC 1 & 2 ── */}
            <div id="g1g2-instalacja">
              <h2 style={h2Style}>Gothic 1 i Gothic 2: Noc Kruka — instalacja</h2>
            </div>

            <div style={warnStyle}>
              <strong>⚠ Ważne:</strong> nie instalujemy ręcznie oddzielnie Player Kita, System Packa, ani nie ustawiamy trybów zgodności. Nie jest to potrzebne.
            </div>

            <div id="g1g2-steam">
              <h3 style={h3Style}>Wybór wersji na Steam</h3>
              <p>
                Najbezpieczniejszą wersją gry, zawierającą najmniej zbędnych plików, jest wersja <strong>„Original Release"</strong>.
                Aby ją wybrać: odnajdź grę na Steam, kliknij prawym przyciskiem myszy i wybierz <em>Właściwości</em>.
                Przejdź do zakładki <em>Wersje</em> (Bety gry) i wybierz <strong>Original Release</strong>.
              </p>
              <img
                src="/img/images/PomocTech/steam.JPG"
                alt="Wybór wersji Original Release na Steam"
                style={imgStyle}
              />
            </div>

            <div id="g1g2-union">
              <h3 style={h3Style}>Instalacja Uniona</h3>
              <p>
                Po zainstalowaniu gry należy zainstalować dwa pakiety — w kolejności:
              </p>

              <ol style={{ paddingLeft: "1.4rem", lineHeight: 1.9 }}>
                <li>
                  <strong>Union Primary Universal</strong>{" "}
                  <a
                    href="https://drive.google.com/file/d/1HujF5KCAKlvqL5Qi8EtiT8GsG5WDpDf2/view"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={linkStyle}
                  >
                    (pobierz)
                  </a>
                  <div style={hintBoxStyle}>
                    <ul style={{ margin: 0, paddingLeft: "1.2rem" }}>
                      <li>Player Kit — umożliwia rozgrywkę z modami</li>
                      <li>Zaktualizowane pliki wykonywalne</li>
                      <li>Naprawione zasoby gry</li>
                      <li>Zwiększony limit pamięci RAM z 2 GB do 4 GB (laa hack)</li>
                    </ul>
                  </div>
                </li>
                <li>
                  <strong>Union 1.0m lub nowszy</strong>{" "}
                  <a
                    href="https://drive.google.com/file/d/1AkU5qvxIx7zc3kdpGAwlgA-2WiGS7sU5/view"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={linkStyle}
                  >
                    (pobierz)
                  </a>
                  <div style={hintBoxStyle}>
                    <ul style={{ margin: 0, paddingLeft: "1.2rem" }}>
                      <li>Łatki oraz ulepszenia dla silnika ZenGine</li>
                    </ul>
                  </div>
                </li>
              </ol>

              <div style={noteStyle}>
                <strong>Jak sprawdzić, czy Union jest poprawnie zainstalowany?</strong><br />
                Po prawidłowej instalacji Uniona 1.0m w menu gry powinien pojawić się napis <strong>„Union 1.0m"</strong>.
                Jeżeli widnieje tam sam napis „Union" — pobrałeś starą lub zmodyfikowaną wersję.
              </div>
            </div>

            <div id="g1g2-problemy">
              <h3 style={h3Style}>Możliwe problemy z instalacją</h3>
              <p>
                Union jest wrażliwy na specjalne znaki w ścieżce instalacji. Nazwy folderów takie jak <em>„Złote Wrota"</em> czy <em>„Złota Edycja"</em>
                {" "}zawierające polskie znaki uniemożliwią poprawną instalację — należy je usunąć ze ścieżki.
              </p>
              <img
                src="/img/images/PomocTech/UnionFatal.png"
                alt="Błąd UnionFatal — polskie znaki w ścieżce"
                style={imgStyle}
              />
            </div>

            <div id="g1g2-workshop">
              <h3 style={h3Style}>Korzystanie z wersji Workshop na Steam</h3>
              <p>
                Nawet jeśli korzystasz z wersji Workshop, dla pewności warto ręcznie zainstalować <strong>Union Primary Universal</strong> oraz <strong>Union 1.0m</strong> z powodów:
              </p>
              <ul style={{ paddingLeft: "1.4rem", lineHeight: 1.9 }}>
                <li>Będziesz mieć pewność, że laa hack jest zainstalowany — część modów (szczególnie tych korzystających z DX11) potrzebuje więcej niż 2 GB pamięci RAM, co ogranicza liczbę crashy.</li>
                <li>Masz pewność, że posiadasz Uniona we właściwej wersji.</li>
              </ul>

              <div style={dividerStyle} />
            </div>

            <div id="g1g2-vcpp">
              <h3 style={h3Style}>Biblioteka Visual C++ (Microsoft)</h3>
              <p>
                Biblioteki C++ są wymagane przez wiele gier. Na czystym systemie może ich brakować — objawia się to tym, że po kliknięciu „Graj" nic się nie dzieje i po kilku sekundach można próbować ponownie.
              </p>
              <p>
                <a href="https://aka.ms/vc14/vc_redist.x86.exe" style={linkStyle}>
                  Pobierz Visual C++ Redistributable (x86)
                </a>
              </p>

              <div style={dividerStyle} />
            </div>

            <div id="g1g2-dx">
              <h3 style={h3Style}>Problemy z grafiką i DirectX</h3>
              <p>
                Jeśli gra nie uruchamia się lub pojawiają się błędy dotyczące inicjalizacji grafiki bądź DirectX — w zależności od konfiguracji sprzętowej może być potrzebny dodatkowy wrapper graficzny. Dostępne są dwie opcje:
              </p>

              <p><strong>1. GD3D11 (DX11) od fyryNy — rekomendowany</strong></p>
              <div style={hintBoxStyle}>
                Unowocześnia grafikę — zmienia cienie i oświetlenie. Działa najlepiej na kartach Nvidia.
                W przypadku kart AMD mogą zdarzać się błędy — wówczas warto zainstalować dodatkowo{" "}
                <a href="https://github.com/doitsujin/dxvk/releases" target="_blank" rel="noopener noreferrer" style={linkStyle}>DXVK</a>{" "}
                (najnowsza wersja, oznaczona jako <em>latest</em>): z archiwum pobieramy folder <code>x32</code> i jego zawartość wypakujemy do folderu <code>System</code> gry — na już zainstalowany DX11.
              </div>
              <p>
                <a
                  href="https://github.com/fyryNy/GD3D11/releases"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={linkStyle}
                >
                  Pobierz GD3D11 od fyryNy
                </a>
                . W sekcji <em>Assets</em> wydania <em>Development</em> wybierz{" "}
                <code>GD3D11-dev.zip</code>. To wersja testowa dla Gothica 1 i 2.
              </p>

              <p><strong>2. Legacy Alt Renderer</strong></p>
              <div style={hintBoxStyle}>
                Umożliwia uruchomienie Gothica i Gothica 2 na procesorach Intel 12. generacji (i nowszych) oraz kartach Intel ARC — bez konieczności korzystania z GD3D11.
              </div>
              <p>
                <a
                  href="https://github.com/SaiyansKing/Gothic-LegacyAltRenderer/releases"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={linkStyle}
                >
                  Pobierz Legacy Alt Renderer (najnowsza stabilna wersja — oznaczona jako „latest")
                </a>
              </p>

              <div style={noteStyle}>
                <strong>Instalacja wrapperów graficznych</strong> wygląda tak samo w obu przypadkach: pobrane archiwum wypakuj do folderu <code>System</code> w katalogu instalacji Gothica.
              </div>

              <div style={dividerStyle} />
            </div>

            <div id="g1g2-pluginy">
              <h3 style={h3Style}>Instalacja pluginów Union</h3>
              <p>
                Pluginy Union należy wrzucać do folderu <code>\Data\Plugins</code>.
                Szczegółowy poradnik znajdziesz na{" "}
                <a
                  href="https://youtu.be/pTKCT1mHr3w"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={linkStyle}
                >
                  filmie
                </a>.
              </p>
            </div>

            {/* ── GOTHIC 3 ── */}
            <div id="g3-instalacja">
              <h2 style={h2Style}>Gothic 3 — instalacja</h2>
            </div>

            <div id="g3-jezyk">
              <div style={warnStyle}>
                <strong>⚠ Ważne — język gry przed instalacją!</strong><br />
                Aby uniknąć problemów z językiem, przed instalacją upewnij się, że masz ustawiony język polski.
                Odnajdź Gothic 3 na Steam, kliknij prawym przyciskiem myszy → <em>Właściwości</em> → zakładka <em>Ogólne</em> → <strong>Język: Polski</strong>.
                Zmiana języka po instalacji może nie gwarantować poprawnej aktualizacji plików.
              </div>
              <img
                src="/img/images/PomocTech/g3jezyk.JPG"
                alt="Ustawienie języka polskiego w Gothic 3 na Steam"
                style={imgStyle}
              />
            </div>

            <div id="g3-steam">
              <h3 style={h3Style}>Wybór wersji na Steam</h3>
              <p>
                Odnajdź Gothic 3 na Steam, kliknij prawym przyciskiem myszy → <em>Właściwości</em> → zakładka <em>Wersje</em> → wybierz <strong>domyślną wersję publiczną</strong>.
              </p>
              <img
                src="/img/images/PomocTech/g3wersje.JPG"
                alt="Wybór domyślnej wersji publicznej Gothic 3 na Steam"
                style={imgStyle}
              />
            </div>

            <div id="g3-patche">
              <h3 style={h3Style}>Aktualizacje i patche</h3>
              <p>
                Poniższe paczki należy instalować w podanej kolejności. Pobierz je z{" "}
                <a
                  href="https://drive.google.com/drive/folders/11EQDtp6FV8XjH6iFwf2cAAcqaCoS7XxO"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={linkStyle}
                >
                  tego folderu Google Drive
                </a>{" "}
                (źródło:{" "}
                <a
                  href="https://sefaris.eu/g3-mod-pack"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={linkStyle}
                >
                  sefaris.eu/g3-mod-pack
                </a>
                ):
              </p>

              <ol style={{ paddingLeft: "1.4rem", lineHeight: 2 }}>
                <li><strong>Community Patch</strong> — <code>Gothic_3_EE_Patch_v1.75.14_Int_Full.exe</code></li>
                <li><strong>Update Pack</strong> — <code>Gothic_3_EE_v1.75_Int_Update_Pack_v1.04.11.exe</code></li>
                <li><strong>Parallel Universe Patch</strong> — <code>Gothic_3_Parallel_Universe_Patch_v1.1.1.exe</code></li>
                <li>
                  <strong>Update Pack 1.05</strong> — <code>UP105.zip</code><br />
                  <span style={{ fontSize: "0.9rem", color: "#c8a87a" }}>
                    Pliki z archiwum należy wypakować bezpośrednio do głównego folderu z grą.
                  </span>
                </li>
              </ol>

              <div style={noteStyle}>
                Po wykonaniu wszystkich powyższych kroków Gothic 3 jest gotowy do grania.
              </div>
            </div>

          </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
