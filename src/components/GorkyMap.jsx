import React, { useEffect, useRef, useState } from "react";
import s from "../pages/disciples.module.css";
import g from "../pages/gorky17.module.css";

const symbols = {Przejście:"➜", Skrzynia:"▣", Przedmiot:"◆", Starcie:"⚔", Postać:"●", Oddział:"✚"};
const labels = {Przejście:"Przejścia", Skrzynia:"Skrzynie", Przedmiot:"Przedmioty", Starcie:"Starcia", Postać:"Walczący", Oddział:"Drużyna"};

export default function GorkyMap({card, cards, base, open, initial}) {
  const {grid,points} = card;
  const battle = grid.length > 0;
  const [selected, select] = useState(points.find(p=>p.source===initial));
  const [tactical, setTactical] = useState(battle);
  const [zoom, setZoom] = useState(1);
  const [hidden, setHidden] = useState([]);
  const viewport = useRef(null);
  const [width,height] = tactical ? [grid[0].length, grid.length] : card.size;
  const types = Object.keys(labels).filter(kind=>points.some(p=>p.kind===kind));
  const visible = types.filter(kind=>!hidden.includes(kind)).flatMap(kind=>points.filter(p=>p.kind===kind));
  const grouped = [];
  for (const point of visible) {
    const key = point.pos?.join(",") || (battle ? point.target+"-"+point.variant : point.source);
    const group = grouped.find(g=>g.key===key);
    if (group) group.members.push(point);
    else grouped.push({key,members:[point]});
  }
  const markers = grouped.filter(({members})=>members[0].pos && (!battle || tactical));
  const shared = grouped.find(({members})=>members.includes(selected))?.members || [];
  const groupName = members => [...new Set(members.map(p=>p.name))].join(" / ");
  const target = cards[selected?.target];
  const via = cards[selected?.via];
  const hp = (target?.variants?.[selected?.variant]?.stats || target?.stats)?.["Punkty życia"];
  const choose = point => {
    select(point);
    if (battle && point.pos) setTactical(true);
  };
  useEffect(()=>{
    if (!selected?.pos) return;
    const el = viewport.current;
    const [x,y] = selected.pos;
    el.scrollLeft = el.scrollWidth*x/width-el.clientWidth/2;
    el.scrollTop = el.scrollHeight*y/height-el.clientHeight/2;
  },[selected,zoom,width,height]);
  return <section>
    <div className={g.tools}>
      {battle && <><button className={s.source} aria-pressed={tactical} onClick={()=>setTactical(true)}>Siatka taktyczna</button>
        <button className={s.source} aria-pressed={!tactical} onClick={()=>{setTactical(false); select(null)}}>Tło starcia</button></>}
      {types.map(kind=><button key={kind} className={s.source} aria-pressed={!hidden.includes(kind)}
        onClick={()=>{
          if (selected?.kind===kind) select(null);
          setHidden(hidden.includes(kind)? hidden.filter(k=>k!==kind):[...hidden,kind]);
        }}>{symbols[kind]} {labels[kind]} · {points.filter(p=>p.kind===kind).length}</button>)}
      <div className={g.zoom}>
        <button className={s.source} aria-label="Oddal" disabled={zoom===1} onClick={()=>setZoom(zoom-.5)}>−</button>
        <button className={s.source} aria-label="Przywróć powiększenie" onClick={()=>setZoom(1)}>{zoom}×</button>
        <button className={s.source} aria-label="Przybliż" disabled={zoom===3} onClick={()=>setZoom(zoom+.5)}>+</button>
      </div>
    </div>
    <div className={g.frame} onKeyDown={e=>{if(e.key==="Escape")select(null)}}>
      <div className={g.viewport} ref={viewport}>
        <div className={g.board} style={{width:zoom*100+"%",aspectRatio:width+"/"+height,
          maxWidth:tactical ? 490*width/height*zoom : undefined, minWidth:tactical ? width*21*zoom : undefined}}>
          {tactical ? <div className={g.cells} style={{gridTemplateColumns:"repeat("+width+",1fr)"}}>
            {grid.join("").split("").map((cell,i)=><span key={i} data-blocked={cell==="O"}/>)}
          </div> : <img alt={card.name} src={base+card.background}/>}
          {markers.map(({key,members})=>{
            const p = members[0];
            const title = (p.kind==="Przejście" ? "Przejście → " : "")+groupName(members);
            return <button key={key} title={title} aria-label={title} aria-pressed={members.includes(selected)}
            className={g.pin} data-kind={p.kind} onClick={()=>choose(p)}
            style={{left:"clamp(14px,"+(p.pos[0]+(tactical ? .5 : 0))*100/width+"%,100% - 14px)",
              top:"clamp(14px,"+(p.pos[1]+(tactical ? .5 : 0))*100/height+"%,100% - 14px)"}}>
            {tactical && cards[p.target].art ? <img alt="" src={base+cards[p.target].art}/> : symbols[p.kind]}
          </button>})}
        </div>
      </div>
      {selected && <div role="region" aria-label="Szczegóły znacznika" className={g.popup}>
        <button className={g.close} aria-label="Zamknij" onClick={()=>select(null)}>×</button>
        <small>{selected.kind} · {selected.pos?.join(", ") || "bez pozycji"}</small>
        <h2>{selected.name}</h2>
        {shared.length>1 && selected.pos && shared.map(p=>
          <button key={p.source} aria-pressed={p===selected} onClick={()=>choose(p)}>{symbols[p.kind]} {p.name}</button>)}
        {target.section==="Mapy" ? <>
          <img className={g.preview} alt="" src={base+target.art}/>
          {via && <button onClick={()=>open(via.id,undefined,selected.source)}>Po drodze · {via.name} ⚔</button>}
          <button className={s.more} onClick={()=>open(target.id,undefined,selected.source)}>
            {target.grid.length ? "Zobacz starcie" : "Przejdź do mapy"} › {target.name}</button>
        </> : selected.kind==="Skrzynia" ? Object.entries(selected.inventory).map(([id,n])=>
          <button key={id} onClick={()=>open(id)}><img src={base+cards[id].art} alt=""/>{cards[id].name} × {n} ›</button>)
          : <><p>{target.description || (hp && hp+" PŻ")}</p>
            <button className={s.more} onClick={()=>open(target.id,selected.variant)}>Otwórz kartę ›</button></>}
      </div>}
    </div>
    <em>{battle ? "Siatka pokazuje pozycje zapisane w skrypcie. Skład drużyny zależy od przebiegu gry. Jedno pole może wskazywać kilka możliwych postaci."
      : "Zielone strzałki prowadzą do innych map. Przejście w grze może wymagać przedmiotu lub wygranej walki."}</em>
    {!!visible.length && <div className={g.points}>{grouped.map(({key,members})=>{
      const p = members[0];
      return <button key={key} className={s.source} aria-pressed={members.includes(selected)} onClick={()=>choose(p)}>
        {symbols[p.kind]} {groupName(members)} · {p.pos?.join(", ") || "bez pozycji"+(members.length>1?" × "+members.length:"")}</button>
    })}</div>}
  </section>;
}
