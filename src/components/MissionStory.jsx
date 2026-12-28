import React from "react";
import CardArt from "./CardArt";
import s from "./MissionMap.module.css";

function Lines({lines}) {
  return lines.map((line,i)=>line.goal ?
    <p key={i} className={s.goal}><strong>Nowy cel</strong> · {line.goal}</p> :
    <div key={i} className={s.speech}>
      {line.art && <CardArt digest={line.art}/>}
      <div>{line.speaker && <strong>{line.speaker}</strong>}<p>{line.text}</p></div>
    </div>);
}

function Outcomes({routes,readEvent}) {
  return routes.map((route,i)=><div key={i} className={s.route}>
    {routes.length>1 && <small>Wariant {i+1}</small>}
    {route.winner && <strong>Wygrywa · {route.winner}</strong>}
    <ul>{[...new Set(route.conditions)].map(condition=><li key={condition}>{condition}</li>)}</ul>
    {route.factions.length>0 && <p>Frakcje objęte zdarzeniem · {route.factions.join(", ")}</p>}
    {!route.enabled && <p>Na początku misji ten wariant jest nieaktywny.</p>}
    {!route.enabled && !route.switches.some(g=>g.on) && <p>Nie znaleziono zdarzenia, które go włącza.</p>}
    {route.switches.map((gate,j)=><p key={j}>
      <b>{gate.on ? "Włącza" : "Wyłącza"}</b> · {gate.conditions.join(" · ") || gate.name}
    </p>)}
    <div className={s.tools}><button onClick={()=>readEvent(route.id)}>Szczegóły wydarzenia ›</button></div>
  </div>);
}

function Ending({routes,text}) {
  return <>
    {routes.map((r,i)=>r.lines.length>0 && <div key={i}>
      {routes.length>1 && <small>Wariant {i+1}</small>}
      <Lines lines={r.lines}/>
    </div>)}
    <p className={s.prose}>{text}</p>
  </>;
}

export default function MissionStory({story,reader,chapter,expanded,choose,collapse,locate,readEvent}) {
  const {intro,scenes} = story;
  const scene = scenes[chapter-1];
  const first = scene?.lines[0];
  return <section ref={reader} className={`${s.story} ${s.reader}`} aria-label="Fabuła misji">
    <div className={s.bar}>
      <strong>Fabuła misji</strong>
      <select aria-label="Scena" value={chapter} onChange={e=>choose(Number(e.target.value))}>
        <option value="0">Wprowadzenie</option>
        {scenes.map((item,i)=><option key={i} value={i+1}>{i+1}. {item.name}</option>)}
      </select>
      <div className={s.tools}>
        <button aria-label="Poprzednia scena" disabled={!chapter} onClick={()=>choose(chapter-1)}>‹</button>
        <button aria-label="Następna scena" disabled={chapter===scenes.length} onClick={()=>choose(chapter+1)}>›</button>
        <button aria-expanded={expanded} onClick={expanded ? collapse : ()=>choose(chapter)}>
          {expanded ? "Zwiń fabułę ▴" : "Czytaj fabułę ▾"}
        </button>
      </div>
    </div>
    {!expanded ? <p className={s.preview}>{first ? first.text || first.goal : intro}</p> :
      <div key={chapter} className={s.reading} tabIndex={0} aria-label={scene?.name || "Wprowadzenie"}>
        {scene ? <>
          <p>Sceny ułożono według danych misji. Ich kolejność w grze zależy od Twoich decyzji.</p>
          <div className={s.tools}>
            <button onClick={()=>readEvent(scene.id)}>Warunki i skutki ›</button>
            {scene.places.map((p,i)=><button key={i} onClick={()=>locate(i)}>
              Pokaż na mapie · {p.x}, {p.y}
            </button>)}
          </div>
          <Lines lines={scene.lines}/>
        </> : <p className={s.prose}>{intro}</p>}
      </div>}
  </section>;
}

export function MissionObjectives({story,title,defeat,readEvent}) {
  const routes = defeat ? story.losses : story.wins;
  return <section className={`${s.story} ${s.reader}`} aria-label={title}>
    <h3>{title}</h3>
    <div className={s.reading} tabIndex={0}>
      {!defeat && <p className={s.goal}><strong>Cel początkowy</strong> · {story.goal}</p>}
      <Outcomes routes={routes} readEvent={readEvent}/>
      {defeat && !routes.length && <p>W tej misji nie zapisano osobnego zdarzenia porażki.</p>}
      {defeat && <p>Lista obejmuje warunki zapisane w scenariuszu. Ogólne zasady gry mogą również zakończyć misję.</p>}
      <details className={s.spoiler}>
        <summary>Spoiler · {defeat ? "Tekst po porażce" : "Zakończenie po zwycięstwie"}</summary>
        <Ending routes={routes} text={defeat ? story.defeat : story.victory}/>
      </details>
    </div>
  </section>;
}
