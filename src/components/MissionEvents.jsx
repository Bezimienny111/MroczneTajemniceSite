import React, {useEffect, useRef, useState} from "react";
import {norm} from "./CatalogUI";
import s from "./MissionMap.module.css";

function matches(event,filter,query) {
  if (filter==="silent" && event.effects.some(effect=>effect.group==="Komunikaty")) return false;
  if (filter==="inactive" && event.enabled) return false;
  if (filter==="repeat" && event.once) return false;
  if (filter && !["silent","inactive","repeat"].includes(filter) &&
      !event.effects.some(effect=>effect.group===filter)) return false;
  return !query || norm([event.name,event.id,...event.conditions,...event.effects.map(e=>e.text),
    event.factions?.join(" "),event.turns?.join(" "),...event.places.map(p=>p.x+", "+p.y)].join(" ")).includes(query);
}

function summary(event) {
  if (event.ending==="losses") return "Spoiler · Porażka";
  const action = event.effects.find(a=>!a.target && a.group!=="Komunikaty");
  return action?.text.split(" · ").slice(0,2).join(" · ") || event.conditions[0] || event.name;
}

export default function MissionEvents({events,fragments=[],focus,reader,locate,readScene,showEnding}) {
  const [picked,setPicked] = useState(focus?.id);
  const [filter,setFilter] = useState("");
  const [query,setQuery] = useState("");
  const list = useRef(null);
  const archive = filter==="archive";
  const sourceRows = archive ? fragments : events;
  const filtered = sourceRows.filter(e=>matches(e,archive?"":filter,norm(query.trim())));
  const event = filtered.find(e=>e.id===picked) || filtered[0];
  const types = [...new Set(events.flatMap(e=>e.effects.map(a=>a.group)))].sort((a,b)=>a.localeCompare(b,"pl"));
  const triggers = sourceRows.flatMap(source=>source.effects.filter(effect=>effect.target===event?.id)
    .map(effect=>({source,on:effect.on})));
  function visit(id) {
    setQuery("");
    setFilter(fragments.some(e=>e.id===id)?"archive":"");
    setPicked(id);
  }
  useEffect(()=>{ if (focus) visit(focus.id); },[focus]);
  useEffect(()=>{
    const box = list.current;
    const active = box?.querySelector('[aria-current=true]');
    if (active) box.scrollTop = active.offsetTop-(box.clientHeight-active.offsetHeight)/2;
  },[event?.id,filter,query]);

  return <section ref={reader} className={s.story+" "+s.reader} aria-label="Wydarzenia misji">
    <div className={s.row}>
      <strong>{archive?"Pozostałości":"Wydarzenia"} · {filtered.length} / {sourceRows.length}</strong>
      <input type="search" value={query} aria-label="Szukaj wydarzenia" placeholder="Nazwa, warunek, skutek lub ID"
        onChange={e=>setQuery(e.target.value)}/>
      <select aria-label="Filtr wydarzeń" value={filter} onChange={e=>setFilter(e.target.value)}>
        <option value="">Wszystkie wydarzenia</option>
        <option value="silent">Bez komunikatów</option>
        <option value="inactive">Początkowo nieaktywne</option>
        <option value="repeat">Powtarzalne</option>
        {types.map(t=><option key={t} value={t}>{t}</option>)}
        {fragments.length>0 && <option value="archive">Pozostałości w plikach ({fragments.length})</option>}
      </select>
      <div className={s.tools}><button onClick={()=>visit(null)}>Wyczyść</button></div>
    </div>
    {archive && <p className={s.goal}>Zachowały się warunki i skutki, ale brakuje definicji wydarzenia.
      Nie wiadomo, czy te wpisy mogą zadziałać w grze.</p>}
    {!event ? <p>Brak wydarzeń spełniających te kryteria.</p> :
      <div className={s.eventGrid}>
        <div className={s.eventList} ref={list}>
          {filtered.map(e=><button key={e.id} aria-current={e===event} onClick={()=>setPicked(e.id)}>
            <b>{summary(e)}</b>
            <span>{e.name}</span>
          </button>)}
        </div>
        <div key={event.id} className={s.eventBody} tabIndex={0}>
          <small>{event.id} · {archive?"Brak definicji":event.enabled?"Aktywne od początku":"Początkowo nieaktywne"}</small>
          <h3>{event.name}</h3>
          {!archive && <>
          <p>{event.once?"Jednorazowe":"Powtarzalne"} · szansa {event.chance}%</p>
          <p><b>Dotyczy</b> · {event.factions.join(", ") || "Brak wskazanej frakcji"}</p>
          <p><b>Sprawdzane w turze</b> · {event.turns.join(", ") || "Brak wskazanej frakcji"}</p>
          </>}
          <div className={s.route}>
            <strong>Warunki</strong>
            <ul>{event.conditions.map((text,i)=><li key={i}>{text}</li>)}</ul>
            {!event.conditions.length && <p>Brak dodatkowych warunków w danych misji.</p>}
            {event.period>0 && <p>{event.period===1?"Gra sprawdza warunek czasu w każdej turze.":
              "Numer tury musi być wielokrotnością "+event.period+"."}</p>}
            {triggers.length>0 && <div className={s.tools}>
              {triggers.map(({source,on},i)=><button key={i} onClick={()=>visit(source.id)}>
                {on?"Włączane przez":"Wyłączane przez"} · {source.name} ›
              </button>)}
            </div>}
            {!archive && !event.enabled && !triggers.some(g=>g.on) && <p>W danych nie znaleziono zdarzenia aktywującego.</p>}
          </div>
          <div className={s.route}>
            <strong>Skutki w kolejności wykonania</strong>
            <ol>{event.effects.map((effect,i)=><li key={i}>
              {effect.target && sourceRows.some(e=>e.id===effect.target) ?
                <button onClick={()=>visit(effect.target)}>{effect.text} ›</button> : effect.text}
            </li>)}</ol>
          </div>
          <div className={s.tools}>
            {event.chapter && <button onClick={()=>readScene(event.chapter)}>Czytaj scenę ›</button>}
            {event.ending && <button onClick={()=>showEnding(event.ending)}>Zobacz zakończenie ›</button>}
            {!archive && event.places.map((p,i)=><button key={i} onClick={()=>locate(event.id,i)}>
              {p.role} · {p.label} · {p.x}, {p.y} ↗
            </button>)}
          </div>
        </div>
      </div>}
  </section>;
}
