import React, { useEffect, useRef, useState } from "react";
import s from "../pages/disciples.module.css";

export async function readFile(url, signal) {
  const response = await fetch(url, { signal, cache: "no-cache" });
  if (!response.ok) throw new Error(String(response.status));
  // Some servers send Content-Encoding: gzip and browsers already unpack the file.
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes[0]===31 && bytes[1]===139) {
    const body = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
    return new Response(body).json();
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}

export function Thumbnail({row, base}) {
  const ref = useRef(null);
  const src = base+(row.thumb || row.art);
  useEffect(()=>{
    const image = ref.current;
    const observer = new IntersectionObserver(([entry])=>{
      if (entry.isIntersecting) {
        image.src = src;
        observer.disconnect();
      }
    }, {rootMargin:"120px"});
    observer.observe(image);
    return ()=>observer.disconnect();
  },[src]);
  return <img key={src} ref={ref} alt=""/>;
}

export const symbols = {
  Przeciwnicy:"M3 3l3 1 13 13-2 2L4 6ZM14 20l6-6m-2 4 3 3M21 3l-3 1-4 4 2 2 4-4ZM8 14l-5 5 2 2 5-5M4 14l6 6",
  Broń:"M12 2v5m0 10v5M2 12h5m10 0h5M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M11 12h2",
  Dialogi:"M3 4h18v13H9l-5 4v-4H3ZM7 9h10M7 13h6",
  Jednostki:"M12 2 21 5v6q0 6-9 11Q3 17 3 11V5Z M12 2v20 M3 8h18",
  Przedmioty:"M2 9l5-6h10l5 6-10 12Z M2 9h20M7 3l5 18 5-18M8.5 9 12 3l3.5 6",
  Budynki:"M3 21V6h3v3h3V6l3-4 3 4v3h3V6h3v15H3ZM10 21v-5q2-4 4 0v5M3 12h18",
  Zaklęcia:"M12 1 14 9 22 12 14 15 12 23 10 15 2 12 10 9Z M19 2v5M16.5 4.5h5M5 17v5M2.5 19.5h5",
  Postacie:"M8 12q-2-2-1-5a5 5 0 0 1 10 0q1 3-1 5l5 4v5H3v-5Z M8 12l4 4 4-4M12 16v5",
  Mapy:"M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3z M9 2v17 M15 5v17",
};
export const norm = value => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replaceAll("ł","l");

export function Icon({name}) {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={symbols[name]}/></svg>;
}

export function FilterBar({title,options,group,change,level=1}) {
  const optionsId = ["groupOptions","subgroupOptions","bonusOptions","targetOptions"][level-1];
  const [expanded,setExpanded] = useState(true);
  const bar = useRef(null);
  if (group && !options.some(([value])=>value===group)) options = [...options,[group,0]];
  useEffect(()=>{
    if (!expanded) return;
    const box = bar.current;
    const button = box.querySelector('[aria-pressed=true]');
    box.scrollLeft = button.offsetLeft-(box.clientWidth-button.offsetWidth)/2;
    box.scrollTop = button.offsetTop-(box.clientHeight-button.offsetHeight)/2;
  },[group,expanded,options]);
  return <div className={s.quickFilters}>
    <button className={s.quickToggle} aria-expanded={expanded} aria-controls={optionsId}
      onClick={()=>setExpanded(!expanded)}>
      <b>{(level===2 || level===4) && "↳ "}{title}</b>{!expanded && " · "+(group||"Wszystko")} {expanded?"▴":"▾"}
    </button>
    <div id={optionsId} ref={bar} role="group" aria-label={title} hidden={!expanded}>
      {options.map(([value,count])=><button key={value} aria-pressed={group===value}
        onClick={()=>change(value)}>{value||"Wszystko"} <span>{count}</span></button>)}
    </div>
  </div>;
}
