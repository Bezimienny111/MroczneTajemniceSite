import React from "react";
import Lightbox from "@site/src/components/Lightbox";

export default function Root({ children }) {
  return (
    <>
      {children}
      <Lightbox />
    </>
  );
}
