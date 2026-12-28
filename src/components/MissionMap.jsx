import React, {useEffect, useRef, useState} from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import CardArt from "./CardArt";
import MissionStory, {MissionObjectives} from "./MissionStory";
import MissionEvents from "./MissionEvents";
import s from "./MissionMap.module.css";

const symbols = {"Miasta":"♜","Oddziały":"⚔","Ruiny":"◆","Kupcy":"⚖","Wieże magów":"✦","Najemnicy":"✥","Trenerzy":"▲","Targowiska":"●","Złoża":"◇","Torby":"▣","Krajobraz":"♧"};
const label = p=>p.name+" · "+p.x+", "+p.y;
const panels = {story:"Fabuła",events:"Wydarzenia",wins:"Warunki zwycięstwa",losses:"Warunki przegranej"};

function spriteStyle(p,size) {
  // The tile position is the leading corner of the footprint. Frames use its centre.
  const [,width,dx,dy] = p.frame;
  const span = p.span ?? 1;
  const pixels = (size+2)*64;
  return {width:100*width/pixels+"%",left:100*(p.left+dx/pixels)+"%",
    top:100*(p.top+2*(dy+16*(span-1))/pixels)+"%"};
}

function Roster({title,members,records,open}) {
  return <div className={s.items}>
    <small>{title} · {members.length}</small>
    {members.map(({unit,level,hp},i)=>{
      const card = records.get(unit);
      return <button key={i} className={s.member} onClick={()=>open("Jednostki",unit)}>
        {card.art && <CardArt digest={card.art}/>}
        <span>{card.name}<span>Poz. {level} · {hp} PŻ</span></span>
      </button>;
    })}
  </div>;
}

function MapPopup({point,stationed,group,records,art,open,select,anchor,viewport,readScene,readEvent}) {
  const panel = useRef(null);
  const {card,frame,name,type,x,y} = point;
  const unit = records.get(card?.links["Typ jednostki"]?.[0]);
  const items = point.items || card?.links["Przedmioty w tym miejscu"] || [];
  const contents = new Map();
  for (const id of items) {
    if (records.has(id)) contents.set(id,(contents.get(id) || 0)+1);
  }
  useEffect(()=>{
    const box = viewport.current;
    const popup = panel.current;
    function place() {
      if (!anchor.current) return;
      const rect = anchor.current.getBoundingClientRect();
      const bounds = box.getBoundingClientRect();
      const right = rect.right-bounds.left+12;
      const left = right+popup.offsetWidth<box.clientWidth ? right :
        rect.left-bounds.left-popup.offsetWidth-12;
      const top = rect.top-bounds.top+(rect.height-popup.offsetHeight)/2;
      popup.style.left = Math.max(6,Math.min(left,box.clientWidth-popup.offsetWidth-6))+"px";
      popup.style.top = Math.max(6,Math.min(top,box.clientHeight-popup.offsetHeight-6))+"px";
    }
    place();
    const observer = new ResizeObserver(place);
    observer.observe(box);
    observer.observe(popup);
    box.addEventListener("scroll",place);
    return ()=>{observer.disconnect();box.removeEventListener("scroll",place);};
  },[point.id,anchor,viewport]);
  return <div ref={panel} className={s.popup} role="dialog" aria-label={name}>
    <button className={s.close} aria-label="Zamknij szczegóły" onClick={()=>select(null)}>×</button>
    <div className={s.heading}>
      {card?.art ? <CardArt digest={card.art}/> : frame && <img src={art+frame[0]+".webp"} alt=""/>}
      <div><small>{type} · {x}, {y}</small><strong>{name}</strong></div>
    </div>
    {point.info && <p>{point.info}</p>}
    {point.event && <>
      <p>{point.role} · {point.label}</p>
      <p>{point.radius!=null ? "Promień strefy · "+point.radius : "Pozycja początkowa powiązanego obiektu"}</p>
      <button className={s.link} onClick={()=>readEvent(point.event.id)}>Warunki i skutki ›</button>
      {point.event.chapter && <button className={s.link} onClick={()=>readScene(point.event.chapter)}>Czytaj scenę ›</button>}
    </>}
    {unit && <p>{unit.name!==name && unit.name+" · "}Poz. {card.stats.Poziom} · {card.stats["Punkty życia"]} PŻ</p>}
    {card?.section==="Budynki" && card.desc && <p className={s.description}>{card.desc}</p>}
    {unit && (point.roster.length>1 ?
      <Roster title="Towarzysze" members={point.roster.slice(1)} records={records} open={open}/> :
      <p>Dowódca bez towarzyszy</p>)}
    {!unit && point.roster && (point.roster.length ?
      <Roster title={type==="Miasta" ? "Garnizon" : "Strażnicy ruin"} members={point.roster} records={records} open={open}/> :
      <p>{type==="Miasta" ? "Brak garnizonu" : "Brak strażników"}</p>)}
    {stationed && <Roster title={"Oddział w mieście · "+stationed.name} members={stationed.roster} records={records} open={open}/>}
    {contents.size>0 && <div className={s.items}>
      <small>{type==="Kupcy" ? "U kupca" : "Przedmioty"}</small>
      {[...contents].map(([id,count])=><button key={id} onClick={()=>open("Przedmioty",id)}>
        {records.get(id).name}{count>1 && " × "+count} ›</button>)}
    </div>}
    {card && <button className={s.link} onClick={()=>open(card.section,card.id)}>Otwórz kartę ›</button>}
    {group.filter(p=>p!==point).map(p=><button key={p.id} className={s.other}
      onClick={()=>select(p.id)}>Na tym polu · {p.name} ›</button>)}
  </div>;
}

export default function MissionMap({map,records,focusId,open}) {
  const art = useBaseUrl("/disciples/art/");
  const viewport = useRef(null);
  const anchor = useRef(null);
  const drag = useRef(null);
  const reader = useRef(null);
  const [panel,setPanel] = useState("story");
  const [chapter,setChapter] = useState(0);
  const [reading,setReading] = useState(false);
  const [events,setEvents] = useState(false);
  const [eventFocus,setEventFocus] = useState(null);
  const [detailed,setDetailed] = useState(false);
  const [hidden,setHidden] = useState([]);
  const [query,setQuery] = useState("");
  const [selected,setSelected] = useState(focusId);
  const [zoom,setZoom] = useState(focusId ? 2 : 1);
  const locations = map.story.events.flatMap(event=>event.places.map((place,j)=>({
    ...place, id:event.id+"-"+j, kind:"Fabuła", name:event.name, event,
  })));
  const base = map.markers.filter(p=>detailed || !p.kind || p.kind==="Miasta");
  const points = (events ? base.concat(locations) : base).map(point=>{
    const card = records.get(point.id) || point.character;
    const type = point.kind || (card ? card.subgroup || "Oddziały" : "Miasta");
    return {...point,card,type,name:card?.name || point.name,
      left:(map.size+2+point.x-point.y)/(2*map.size+4),
      top:(3+point.x+point.y)/(2*map.size+4)};
  });
  const types = Object.keys(symbols).filter(type=>points.some(p=>p.type===type));
  const visible = points.filter(p=>!hidden.includes(p.type) &&
    label(p).toLowerCase().includes(query.trim().toLowerCase()));
  const current = visible.find(p=>p.id===selected);
  // A garrison and its town can occupy the very same tile.
  const pins = new Map();
  for (const p of visible) {
    const key = p.x+","+p.y;
    if (!pins.has(key)) pins.set(key,[]);
    if (p.card) pins.get(key).push(p);
    else pins.get(key).unshift(p);
  }
  const lastZoom = useRef(1);
  useEffect(()=>{
    const box = viewport.current;
    const zooming = lastZoom.current!==zoom;
    lastZoom.current = zoom;
    if (!current && !zooming) return;
    const bounds = box.getBoundingClientRect();
    const pin = anchor.current?.getBoundingClientRect();
    if (!zooming && pin && pin.left>=bounds.left && pin.right<=bounds.right &&
        pin.top>=bounds.top && pin.bottom<=bounds.bottom) return;
    box.scrollLeft = box.scrollWidth*(current?.left ?? .5)-box.clientWidth/2;
    box.scrollTop = box.scrollHeight*(current?.top ?? .5)-box.clientHeight/2;
  },[zoom,current?.id,detailed]);

  function changeView(next) {
    setDetailed(next);
    if (next && zoom===1) setZoom(2);
    if (!next && current?.kind && current.kind!=="Miasta" && !current.event) setSelected(null);
  }

  function chooseScene(number) {
    setChapter(number);
    setReading(true);
  }

  function readScene(number) {
    setPanel("story");
    chooseScene(number);
    requestAnimationFrame(()=>{
      reader.current?.querySelector("select")?.focus({preventScroll:true});
      reader.current?.scrollIntoView({block:"start"});
    });
  }

  function readEvent(id) {
    setEventFocus({id});
    setPanel("events");
    requestAnimationFrame(()=>reader.current?.scrollIntoView({block:"start"}));
  }

  function locateEvent(id,index) {
    setEvents(true);
    setQuery("");
    setSelected(id+"-"+index);
    setZoom(Math.max(zoom,2));
    viewport.current.scrollIntoView({block:"center"});
  }

  function locateScene(index) {
    const scene = map.story.scenes[chapter-1];
    const place = scene.places[index];
    const event = map.story.events.find(e=>e.id===scene.id);
    const target = event.places.findIndex(p=>p.x===place.x && p.y===place.y);
    if (target>=0) locateEvent(event.id,target);
  }

  function startDrag(e) {
    if (e.pointerType!=="mouse" || e.button!==0 || e.target.closest("button")) return;
    const box = viewport.current;
    box.setPointerCapture(e.pointerId);
    drag.current = [box.scrollLeft+e.clientX,box.scrollTop+e.clientY];
  }
  function move(e) {
    if (drag.current) viewport.current.scrollTo(drag.current[0]-e.clientX,drag.current[1]-e.clientY);
  }
  return <div className={s.map} onKeyDown={e=>{if(e.key==="Escape") setSelected(null);}}>
    <small>{map.group} · {map.size} × {map.size}</small>
    <div className={s.row}>
      <h2>{map.name}</h2>
      <div role="group" aria-label="Informacje o misji" className={`${s.tools} ${s.panels}`}>
        {Object.entries(panels).map(([key,title])=>
          <button key={key} aria-pressed={panel===key} onClick={()=>setPanel(key)}
            title={key==="losses" ? "Spoiler · Warunki przegranej" : undefined}>{title}</button>)}
      </div>
      <div role="group" aria-label="Widok mapy" className={s.tools}>
        <button aria-pressed={!detailed} onClick={()=>changeView(false)}>Znaczniki</button>
        <button aria-pressed={detailed} onClick={()=>changeView(true)}>Szczegóły</button>
      </div>
      <div role="group" aria-label="Skala mapy" className={s.tools}>
        <button aria-label="Oddal" disabled={zoom===1} onClick={()=>setZoom(zoom/2)}>−</button>
        <button title="Dopasuj mapę" onClick={()=>setZoom(1)}>{zoom}×</button>
        <button aria-label="Przybliż" disabled={zoom===8} onClick={()=>setZoom(zoom*2)}>+</button>
      </div>
    </div>
    {panel==="story" ?
      <MissionStory story={map.story} reader={reader} chapter={chapter} expanded={reading}
        choose={chooseScene} collapse={()=>setReading(false)} locate={locateScene} readEvent={readEvent}/> :
      panel==="events" ?
      <MissionEvents events={map.story.events} fragments={map.story.fragments} focus={eventFocus} reader={reader}
        locate={locateEvent} readScene={readScene} showEnding={setPanel}/> :
      <MissionObjectives key={panel} story={map.story} title={panels[panel]} defeat={panel==="losses"} readEvent={readEvent}/>}
    <div className={s.tools} role="group" aria-label="Warstwy mapy">
      {types.map(type=><button key={type} data-kind={type} aria-pressed={!hidden.includes(type)}
        onClick={()=>setHidden(hidden.includes(type) ? hidden.filter(t=>t!==type) : [...hidden,type])}>
        <b aria-hidden="true">{symbols[type]}</b> {type} · {points.filter(p=>p.type===type).length}</button>)}
      {locations.length>0 && <button data-kind="Fabuła" aria-pressed={events}
        onClick={()=>{setEvents(!events);if (current?.event) setSelected(null);}}>
        <b aria-hidden="true">✧</b> Punkty wydarzeń · {locations.length}
      </button>}
      <button onClick={()=>{setHidden([]);setEvents(false);setQuery("");setSelected(null);setZoom(1);}}>Resetuj</button>
    </div>
    <div className={s.row}>
      <input type="search" aria-label="Szukaj na mapie" placeholder="Szukaj na mapie" value={query} onChange={e=>setQuery(e.target.value)}/>
      <select aria-label="Miejsce na mapie" value={current?.id || ""} onChange={e=>setSelected(e.target.value)}>
        <option value="">{visible.length ? "Wybierz znacznik ("+visible.length+")" : "Brak wyników"}</option>
        {visible.map(p=><option key={p.id} value={p.id}>{label(p)}</option>)}
      </select>
    </div>
    <div className={s.stage}>
    <div ref={viewport} className={s.viewport} onPointerDown={startDrag} onPointerMove={move}
      onLostPointerCapture={()=>{drag.current=null;}}>
      <div className={s.field} data-dense={zoom===1 && pins.size>100} data-overview={zoom===1} style={{width:zoom*100+"%"}}>
        <img src={art+map.background+".webp"} alt={"Teren misji "+map.name} draggable={false}/>
        {detailed && visible.filter(p=>p.frame).sort((a,b)=>a.top-b.top).map(p=>
          <button key={p.id} className={s.object} data-kind={p.type} style={spriteStyle(p,map.size)}
            title={label(p)} aria-label={label(p)} aria-pressed={p===current}
            ref={p===current ? anchor : null} onClick={()=>setSelected(p.id)}>
            <img src={art+p.frame[0]+".webp"} alt="" draggable={false}/>
          </button>)}
        {[...pins].map(([key,group])=>{
          const index = group.findIndex(p=>p===current);
          const p = index<0 ? group[0] : group[index];
          if (detailed && p.frame) return null;
          const title = group.map(label).join(" / ");
          return <button key={key} className={s.pin} title={title} aria-label={title} data-kind={p.type}
            ref={index>=0 ? anchor : null}
            style={{left:p.left*100+"%",top:p.top*100+"%"}} aria-pressed={index>=0}
            onClick={()=>setSelected(group[(index+1)%group.length].id)}>
            {p.event ? "✧" : symbols[p.type]}{group.length>1 && <sup>{group.length}</sup>}
          </button>;
        })}
      </div>
    </div>
    {current && <MapPopup key={current.id} point={current} group={pins.get(current.x+","+current.y)}
      stationed={current.stationed && points.find(p=>p.id===current.stationed)}
      records={records} art={art} open={open} select={setSelected} anchor={anchor} viewport={viewport}
      readScene={readScene} readEvent={readEvent}/>}
    </div>
    <p>Stan początkowy misji. Przeciągnij powiększoną mapę. {detailed ?
      "Kliknij obiekt, aby zobaczyć jego opis." : "Ponowne kliknięcie znacznika z liczbą przełącza obiekt na tym samym polu."}</p>
  </div>;
}
