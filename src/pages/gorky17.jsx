import React, { useEffect, useRef, useState } from "react";
import Layout from "@theme/Layout";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { FilterBar, Icon, norm, readFile, Thumbnail } from "../components/CatalogUI";
import GorkyMap from "../components/GorkyMap";
import s from "./disciples.module.css";
import g from "./gorky17.module.css";

const sections = ["Postacie","Przeciwnicy","Broń","Przedmioty","Mapy","Dialogi"];
const chapters = ["Port","Kanały","Muzeum","Miasto","Laboratorium","Inne"];
const initial = {section:"Postacie",id:"hero-20",group:"",kind:"",query:"",reverse:false};
const groups = row => row.chapters || [row.group];
const protections = row => [...new Set(row.variants.flatMap(v=>Object.keys(v.protection)))];
const subtitle = row => row.kind ? row.group+" · "+row.kind : row.lines ?
  row.group+" · "+row.lines.length+" wyp." : groups(row).join(" · ");

function filters(rows, keys, order=[]) {
  const values = rows.flatMap(keys);
  const unique = [...new Set(values)].sort((a,b)=>order.indexOf(a)-order.indexOf(b)||a.localeCompare(b,"pl"));
  return [["",rows.length], ...unique.map(v=>[v,values.filter(key=>key===v).length])];
}

function Entry({row,base,active,click,extra}) {
  return <button className={s.entry} data-id={row.id} aria-current={active} onClick={click}>
    <span className={s.thumb}>{row.art ? <Thumbnail row={row} base={base}/> : <Icon name={row.section}/>}</span>
    <span><b>{row.name}</b><em>{extra || subtitle(row)}</em></span><i>›</i>
  </button>;
}

function Facts({title,values}) {
  if (!values || !Object.keys(values).length) return null;
  return <section><h3>{title}</h3><dl>{Object.entries(values).map(([label,value])=>
    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>;
}

function Detail({card,cards,base,open,focus}) {
  const [variant,setVariant] = useState(typeof focus==="number" ? focus : 0);
  const version = card.variants?.[variant];
  const map = card.section==="Mapy";
  const [scene,setScene] = useState(null);
  const links = {};
  for (const [label,id,extra,index] of card.links) {
    if (label==="Starcia" && index!==variant) continue;
    (links[label] ||= []).push({id,extra,index});
  }
  const stories = links["Fabuła"];
  const lines = card.lines || cards[scene]?.lines;
  return <>
    <div className={s.hero+" "+(map?g.mapHead:"")}>
      {!map && !card.lines && <span className={s.portrait}>{card.art ?
        <img src={base+card.art} alt=""/> : <Icon name={card.section}/>}</span>}
      <div className={s.bio}>
        <small>{subtitle(card)}</small>
        <h1>{card.name}</h1>
        {card.description && <p>{card.description}</p>}
        {card.number && <code>ID {card.number}</code>}
      </div>
      {stories && <button className={s.source} aria-pressed={!!scene} onClick={()=>setScene(scene ? null : stories[0].id)}>Fabuła</button>}
    </div>
    {lines && <section>
      {stories && <select className={g.select} aria-label="Scena" value={scene} onChange={e=>setScene(e.target.value)}>
        {stories.map(({id})=><option key={id} value={id}>{cards[id].name}</option>)}</select>}
      <div className={g.dialogue} key={scene}>{lines.map(([who,text],i)=>
        <p key={i}><b>{who}</b>{text}</p>)}</div>
    </section>}
    {map && <GorkyMap {...{card,cards,base,open}} initial={focus}/>}
    {card.variants?.length>1 && <div className={g.tools}>{card.variants.map((v,i)=>
      <button key={i} className={s.source} aria-pressed={i===variant} onClick={()=>setVariant(i)}>
        Wariant {i+1}{v.type!==undefined && " · typ "+v.type}</button>)}</div>}
    <div className={s.stats}>
      <Facts title="Charakterystyka" values={version?.stats || card.stats}/>
      {!!version?.attacks?.length && <section><h3>Ataki</h3><dl>{version.attacks.map((a,i)=>
        <div key={i}><dt>{a.name.replace("Short Attack","· z bliska").replace("Long Attack","· z dystansu")}</dt>
          <dd>maks. {a.damage} PŻ</dd></div>)}</dl></section>}
      <Facts title="Ochrona" values={version?.protection}/>
    </div>
    {!!Object.keys(card.inventory || {}).length && <section><h3>Wyposażenie</h3>
      <div className={s.links}>{Object.entries(card.inventory).map(([id,n])=>
        <Entry key={id} base={base} row={cards[id]} extra={cards[id].group+" · × "+n} click={()=>open(id)}/>)}</div>
    </section>}
    {Object.entries(links).map(([label,entries])=>{
      if (label==="Fabuła") return null;
      const title = label+" · "+entries.length;
      const content = <div className={s.links}>{entries.map(({id,extra,index},i)=>
        <Entry key={i} row={cards[id]} base={base} click={()=>open(id,label==="Starcia"?undefined:index)}
          extra={extra && subtitle(cards[id])+" · "+extra}/>)}</div>;
      return <section key={label}>{entries.length>12 ?
        <details className={g.related}><summary>{title}</summary>{content}</details> :
        <><h3>{title}</h3>{content}</>}</section>;
    })}
    <details className={g.source}><summary>Źródło danych</summary>
      <code>{version?.source || card.source || card.id}</code>
      {card.chapters && <p>Plik pierwszego wystąpienia. Warianty grupują wpisy o tych samych parametrach i atakach.</p>}
    </details>
  </>;
}

function Catalog({cards,base}) {
  const [state,setState] = useState(initial);
  const {section,id,focus,group,kind,query,reverse} = state;
  const [history,setHistory] = useState([]);
  const detail = useRef(null);
  const list = useRef(null);
  const chapter = ["Przeciwnicy","Mapy","Dialogi"].includes(section);
  const rows = Object.values(cards).filter(row=>row.section===section);
  const needle = norm(query.trim());
  const searched = rows.filter(row=>!needle || norm([row.name,row.number,row.id,row.source,
    row.description,subtitle(row),row.lines?.flat().join(" "),row.points?.map(p=>p.name).join(" ")].join(" ")).includes(needle));
  const grouped = searched.filter(row=>!group || groups(row).includes(group));
  const secondary = section==="Przeciwnicy" ? protections : row=>[row.kind];
  const filtered = grouped.filter(row=>!kind || secondary(row).includes(kind));
  filtered.sort((a,b)=>a.name.localeCompare(b.name,"pl",{numeric:true})*(reverse?-1:1));
  const card = filtered.find(row=>row.id===id) || filtered[0];
  const selected = card?.chapters && kind ? card.variants.findIndex(v=>kind in v.protection) : focus;
  const update = changes => setState({...state,id:null,focus:undefined,...changes});
  const jump = () => requestAnimationFrame(()=>detail.current?.scrollIntoView({block:"start"}));
  function open(target,point,origin) {
    setHistory([...history,origin ? {...state,id:card.id,focus:origin} : state]);
    setState({...initial,section:cards[target].section,id:target,focus:point});
    jump();
  }
  useEffect(()=>{
    const box = list.current;
    const active = box.querySelector('[aria-current=true]');
    if (active) box.scrollTop = active.offsetTop - (box.clientHeight-active.offsetHeight)/2;
  },[card?.id]);
  return <>
    <div className={s.ribbon}>
      <nav aria-label="Katalog">{sections.map(name=><button key={name} aria-current={section===name}
        onClick={()=>{setHistory([]); setState({...initial,section:name,id:name==="Mapy"?"01_port":initial.id})}}>
        <Icon name={name}/>{name}</button>)}</nav>
      <FilterBar title={chapter?"Rozdział":"Kategoria"} group={group}
        options={filters(searched,groups,chapter?chapters:[])} change={value=>update({group:value,kind:""})}/>
      {["Mapy","Przeciwnicy"].includes(section) && <FilterBar title={section==="Mapy"?"Rodzaj":"Ochrona"} level={2} group={kind}
        options={filters(grouped,secondary)} change={value=>update({kind:value})}/>}
      <div className={s.controls}>
        <h2>{section}</h2><span className={s.count}>Znaleziono · {filtered.length} / {rows.length}</span>
        <label className={s.search}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l7 7"/></svg>
          <input type="search" value={query} aria-label="Szukaj w dziale" placeholder={section==="Dialogi"?"Szukaj w dialogach":"Szukaj nazwy lub ID"}
            onChange={e=>update({query:e.target.value})}/></label>
        <button onClick={()=>setState({...state,reverse:!reverse})}>{reverse?"Z–A ↑":"A–Z ↓"}</button>
        <button onClick={()=>setState({...initial,section,id:section==="Mapy"?"01_port":initial.id})}>Wyczyść</button>
      </div>
    </div>
    <div className={s.workspace}>
      <aside><div className={s.list} ref={list}>{filtered.map(row=>
        <Entry key={row.id} row={row} base={base} active={row===card}
          click={()=>{update({id:row.id}); if (window.innerWidth<=815 || detail.current.getBoundingClientRect().top<60) jump()}}/>)}
        {!card && <p className={s.empty}>Brak wyników</p>}</div></aside>
      <article className={s.detail} ref={detail}>
        {!!history.length && <button className={g.back} onClick={()=>{
          setState(history.at(-1));setHistory(history.slice(0,-1));jump();
        }}>‹ Wróć do poprzedniej karty</button>}
        {card ? <Detail key={card.id+":"+selected} {...{card,cards,base,open}} focus={selected}/> :
          <p className={s.empty}>Zmień zapytanie lub wyczyść filtry.</p>}
      </article>
    </div>
  </>;
}

export default function Gorky17() {
  const base = useBaseUrl("/gorky17/");
  const [cards,setCards] = useState(null);
  const dialog = useRef(null);
  useEffect(()=>{
    readFile(base+"katalog.json.gz").then(setCards).catch(()=>setCards(false));
  },[base]);
  return <Layout title="Gorky 17 – kompendium">
    <main className={s.root+" "+g.root}>
      <header>
        <div className={s.brand}><Icon name="Broń"/><strong><small>Gorky 17</small>Akta operacji</strong></div>
        <div className={s.bar}><span className={s.caption}>Steam · PL</span>
          <button className={s.source} onClick={()=>dialog.current.showModal()}>Źródła danych</button></div>
      </header>
      {cards ? <Catalog cards={cards} base={base}/> : <p className={s.notice}>
        {cards===false?"Nie udało się wczytać katalogu. Odśwież stronę i spróbuj ponownie.":"Wczytywanie katalogu…"}</p>}
      <dialog ref={dialog} aria-label="Źródła danych"><h2>Gorky 17 · Steam PL</h2>
        <p>Dane pochodzą z archiwów other.dat, lang.dat i sprite.dat. Nazwy lokacji, tytuły scen i kategorie nadano na potrzeby kompendium.</p>
        <p>Parametry i wyposażenie pochodzą ze skryptów. Maksymalne obrażenia nie uwzględniają obrony celu. Wpisy starcia obejmują też postacie warunkowe i wyłączone.</p>
        <button className={s.source} onClick={()=>dialog.current.close()}>Zamknij</button></dialog>
    </main>
  </Layout>;
}
