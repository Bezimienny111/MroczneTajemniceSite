import { useState, useEffect, useRef, useCallback } from "react";

/**
 * Hook do obsługi podświetlania aktywnej sekcji w spisie treści.
 * Rozwiązuje problem z sekcjami na dole strony, które są zbyt krótkie,
 * aby standardowy scroll-based detection mógł je poprawnie wykryć.
 *
 * @param {Array<{id: string}>} sections - tablica sekcji z polem `id`
 * @returns {{ activeId: string, handleTocClick: (id: string) => void }}
 */
export default function useTocHighlight(sections) {
  const [activeId, setActiveId] = useState("");
  const clickedIdRef = useRef(null);
  const sectionsRef = useRef(sections);
  sectionsRef.current = sections;

  const handleTocClick = useCallback((id) => {
    clickedIdRef.current = id;
    setActiveId(id);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const secs = sectionsRef.current;
      if (!secs || secs.length === 0) return;

      // Jeśli kliknięto element w spisie treści, utrzymuj go jako aktywny
      // dopóki jest widoczny w oknie przeglądarki
      if (clickedIdRef.current) {
        const el = document.getElementById(clickedIdRef.current);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top >= -200 && rect.top < window.innerHeight) {
            setActiveId(clickedIdRef.current);
            return;
          }
        }
        // Sekcja wyszła poza widok — wracamy do standardowej detekcji
        clickedIdRef.current = null;
      }

      // Standardowa detekcja: ostatnia sekcja, której górna krawędź
      // znajduje się powyżej progu (offset)
      const offset = 120;
      let current = secs[0]?.id || "";
      for (const { id } of secs) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return { activeId, handleTocClick };
}
