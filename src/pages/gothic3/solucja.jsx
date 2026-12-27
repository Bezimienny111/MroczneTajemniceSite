import React from "react";
import Guide from "@site/src/components/G3Solucja/pages";
import "@site/src/components/G3Solucja/style.css";
import "@site/src/components/G3Solucja/navigation.css";

function countQuest(id, title) {
  const view = {
    path: "/gothic3/solucja/" + encodeURIComponent(id),
    title,
    referrer: "",
  };
  if (window.goatcounter?.count) {
    window.goatcounter.count(view);
  } else {
    document.querySelector("script[data-goatcounter]")?.addEventListener(
      "load", () => window.goatcounter?.count?.(view), { once: true }
    );
  }
}

export default function Gothic3Guide() {
  return (
    <div className="g3-guide" style={{ "--guide-nav": "var(--ifm-navbar-height)" }}>
      <Guide assetPath="/gothic3/" onQuestView={countQuest} />
    </div>
  );
}
