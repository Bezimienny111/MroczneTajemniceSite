import React from "react";
import Giscus from "@giscus/react";

export default function GiscusComments() {
  return (
    <div className="giscus-comments-wrapper">
      <Giscus
        repo="Bezimienny111/MroczneTajemniceSite"
        repoId="R_kgDORtjjXQ"
        category="Komentarze"
        categoryId="DIC_kwDORtjjXc4C7JNG"
        mapping="pathname"
        strict="0"
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="bottom"
        theme="dark_dimmed"
        lang="pl"
        loading="lazy"
      />
    </div>
  );
}
