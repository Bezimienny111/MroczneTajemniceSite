import React, { useEffect, useRef, useState } from "react";
import Layout from "@theme/Layout";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { FilterBar, Icon, norm, readFile, Thumbnail } from "../components/CatalogUI";
import s from "./disciples.module.css";
import a from "./alien-nations.module.css";

const icons = {Budynki:"Budynki", Mieszkańcy:"Postacie", Wojsko:"Jednostki",
  Zasoby:"Przedmioty", Wynalazki:"Zaklęcia", Kampanie:"Dialogi"};
const editions = {pl:"Alien Nations 2 PL", gold:"The Nations Gold"};
const defaults = {Budynki:"Bakery_Am", Mieszkańcy:"Baker_Am", Wojsko:"Knight1a_Am",
  Zasoby:"Bread", Wynalazki:"Inv-Farming_Am", Kampanie:"amazone-msn0"};
const initial = section => ({section,id:defaults[section],nation:"",group:"",query:"",reverse:false});

function unique(rows, key) {
  const values = new Map();
  for (const row of rows) if (!values.has(key(row))) values.set(key(row),row);
  return [...values.values()];
}

// Finały Gold mają wspólny tytuł, ale każdy lud ma własny scenariusz.
const entries = rows => unique(rows,row=>row.section==="Kampanie"?row.id:row.name);
function filters(rows, field) {
  const names = [...new Set(rows.map(row=>row[field]))].sort((x,y)=>x.localeCompare(y,"pl"));
  return [["",entries(rows).length], ...names.map(name=>[name,entries(rows.filter(row=>row[field]===name)).length])];
}

function Entry({row,base,click,active,note}) {
  return <button className={s.entry} data-id={row.id} aria-current={active} onClick={click}>
    <span className={s.thumb}>{row.art ? <Thumbnail row={row} base={base}/> : <Icon name={icons[row.section]}/>}</span>
    <span><b>{row.name}</b><em>{[row.nation,row.group].join(" · ")}</em>
      {note && <strong>{note}</strong>}</span><i>›</i>
  </button>;
}

function Mission({card}) {
  const [goal,setGoal] = useState(false);
  return <section>
    <div className={s.modes}>
      <button aria-pressed={!goal} onClick={()=>setGoal(false)}>Fabuła</button>
      <button aria-pressed={goal} onClick={()=>setGoal(true)}>Cel misji</button>
    </div>
    <p className={a.story}>{goal?card.goal:card.story}</p>
  </section>;
}

function comparisonValues(card,cards) {
  const values = {...card.stats};
  for (const label of ["Koszt","Produkcja","Wymagania","Miejsce badań","Szkolenie"]) {
    const targets = Object.entries(card.links[label] || {});
    if (targets.length) values[label] = targets.map(([id,note])=>
      [cards[id].name,note].filter(Boolean).join(" ")).sort().join(", ");
  }
  return values;
}

function Comparison({id,data}) {
  if (!data.pl[id] || !data.gold[id]) return null;
  const pl = comparisonValues(data.pl[id],data.pl);
  const gold = comparisonValues(data.gold[id],data.gold);
  const changes = Object.keys({...pl,...gold}).filter(key=>pl[key]!==gold[key]);
  if (!changes.length) return null;
  return <section><h3>Różnice między wydaniami</h3>
    <table className={a.compare}>
      <thead><tr><th>Cecha</th><th>AN2 PL</th><th>Gold</th></tr></thead>
      <tbody>{changes.map(key=><tr key={key}><th scope="row">{key}</th>
        <td>{pl[key]||"—"}</td><td>{gold[key]||"—"}</td></tr>)}</tbody>
    </table>
  </section>;
}

function Detail({card,variants,cards,data,base,open,select}) {
  const peoples = unique(variants.filter(row=>row.family===card.family).concat(variants),row=>row.nation);
  const forms = variants.filter(row=>row.nation===card.nation && row.name===card.name);
  const mission = card.section==="Kampanie";
  return <>
    <div className={s.hero}>
      {card.art ? <img className={a.art} src={base+card.art} alt=""/> :
        <span className={s.portrait}><Icon name={icons[card.section]}/></span>}
      <div className={s.bio}>
        <small>{card.nation} · {card.group}
          {!data.pl[card.id] && " · Tylko Gold"}{!data.gold[card.id] && " · Tylko AN2 PL"}</small>
        <h1>{card.name}</h1>
        {card.description && card.description!==card.name && <p>{card.description}</p>}
        <code>{card.native && card.native!==card.name && card.native+" · "}{card.id}</code>
      </div>
    </div>
    {mission ? <Mission key={card.id} card={card}/> : <>
      {(peoples.length>1 || forms.length>1) && <div className={s.modes}>
        {peoples.map(row=><button key={row.nation} aria-pressed={card.nation===row.nation}
          onClick={()=>select(row)}>{row.nation}{row.name!==card.name && " · "+row.name}</button>)}
        {forms.length>1 && <select value={card.id} aria-label="Wariant" onChange={event=>select(cards[event.target.value])}>
          {forms.map((row,index)=><option key={row.id} value={row.id}>Wariant {index+1} · {row.id}
            {row.section==="Wojsko" && " · "+row.stats["Punkty życia"]+" PŻ"}</option>)}
        </select>}
      </div>}
      {Object.keys(card.stats).length>0 && <section><h3>Charakterystyka</h3>
        <dl className={s.stats}>{Object.entries(card.stats).map(([label,value])=>
          <div key={label}><dt>{label}</dt><dd>{value.replace(".",",")}</dd></div>)}</dl>
      </section>}
      <Comparison id={card.id} data={data}/>
      {Object.entries(card.links).map(([label,links])=>{
        const targets = unique(Object.keys(links).map(key=>cards[key]),row=>[row.section,row.name,row.nation,links[row.id]].join("/"));
        return <section key={label}><h3>{label}</h3>
          <div className={s.links}>{targets.map(row=><Entry key={row.id} row={row}
            base={base} click={()=>open(row)} note={links[row.id]}/>)}</div>
        </section>;
      })}
    </>}
  </>;
}

function Catalog({data,base}) {
  const [edition,setEdition] = useState("pl");
  const [state,setState] = useState(()=>initial("Budynki"));
  const [history,setHistory] = useState([]);
  const detail = useRef(null);
  const list = useRef(null);
  const dialog = useRef(null);
  const {section,id,nation,group,query,reverse} = state;
  const cards = data[edition];
  const rows = Object.values(cards).filter(row=>row.section===section);
  const needle = norm(query.trim());
  const searched = rows.filter(row=>!needle || norm([row.name,row.native,row.id,row.description,
    row.story,row.goal].join(" ")).includes(needle));
  const people = searched.filter(row=>!nation || row.nation===nation);
  const filtered = people.filter(row=>!group || row.group===group);
  const chosen = filtered.find(row=>row.id===id);
  const visible = entries(chosen?[chosen,...filtered]:filtered);
  const order = new Intl.Collator("pl",{numeric:true});
  visible.sort((x,y)=>order.compare(x.name,y.name)*(reverse?-1:1));
  const card = chosen || visible[0];
  const update = changes => setState({...state,id:null,...changes});
  const jump = () => requestAnimationFrame(()=>detail.current?.scrollIntoView({block:"start"}));
  function open(row) {
    setHistory([...history,{...state,id:card.id}]);
    setState({...initial(row.section),id:row.id});
    jump();
  }
  function switchEdition(value) {
    if (edition===value) return;
    setEdition(value);
    setHistory([]);
    const target = data[value][card?.id];
    setState(target ? {...state,id:target.id,query:"",nation:nation?target.nation:"",group:group?target.group:""}
      : initial(section));
  }
  useEffect(()=>{
    const box = list.current;
    const active = box.querySelector('[aria-current=true]');
    if (active) box.scrollTop = active.offsetTop - (box.clientHeight-active.offsetHeight)/2;
  },[card?.id,reverse,edition]);
  return <>
    <header>
      <div className={s.brand}><Icon name="Budynki"/><strong><small>Alien Nations 2</small>Księga ludów</strong></div>
      <div className={s.bar}>
        <div className={s.switcher}>{Object.entries(editions).map(([key,title])=>
          <button key={key} aria-pressed={key===edition} className={key===edition?s.ready:""}
            onClick={()=>switchEdition(key)}>{title}</button>)}</div>
        <button className={s.source} onClick={()=>dialog.current.showModal()}>Źródła danych</button>
      </div>
    </header>
    <div className={s.ribbon}>
      <nav aria-label="Katalog">{Object.entries(icons).map(([name,icon])=>
        <button key={name} aria-current={section===name} onClick={()=>{setState(initial(name));setHistory([])}}>
          <Icon name={icon}/>{name}</button>)}</nav>
      <FilterBar title="Lud" options={filters(searched,"nation")} group={nation}
        change={value=>update({nation:value,group:""})}/>
      <FilterBar title={section==="Kampanie"?"Kampania":"Kategoria"} level={2}
        options={filters(people,"group")} group={group} change={value=>update({group:value})}/>
      <div className={s.controls}>
        <h2>{section}</h2><span className={s.count}>Znaleziono · {visible.length} / {entries(rows).length}</span>
        <label className={s.search}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l7 7"/></svg>
          <input type="search" value={query} aria-label="Szukaj w dziale" placeholder={section==="Kampanie"?"Szukaj w treści misji":"Szukaj nazwy, opisu lub ID"}
            onChange={event=>update({query:event.target.value})}/></label>
        <button onClick={()=>update({id:card?.id,reverse:!reverse})}>{reverse?"Z–A ↑":"A–Z ↓"}</button>
        <button onClick={()=>setState(initial(section))}>Wyczyść</button>
      </div>
    </div>
    <div className={s.workspace}>
      <aside><div className={s.list} ref={list}>{visible.map(row=>
        <Entry key={row.id} row={row} base={base} active={row===card} click={()=>{
          update({id:row.id});
          if (window.innerWidth<=815 || detail.current.getBoundingClientRect().top<60) jump();
        }}/>)}
        {!card && <p className={s.empty}>Brak wyników</p>}</div></aside>
      <article className={s.detail} ref={detail}>
        {!!history.length && <button className={s.source} onClick={()=>{
          setState(history.at(-1));setHistory(history.slice(0,-1));jump();
        }}>‹ Wróć do poprzedniej karty</button>}
        {card ? <Detail {...{card,cards,data,base,open}} variants={rows.filter(row=>row.family===card.family || row.name===card.name)}
          select={row=>update({id:row.id,nation:nation?row.nation:"",query:"",group:group?row.group:""})}/> :
          <p className={s.empty}>Zmień zapytanie lub wyczyść filtry.</p>}
      </article>
    </div>
    <dialog ref={dialog} aria-label="Źródła danych"><h2>Alien Nations 2 · The Nations Gold</h2>
      <p>Parametry i ilustracje pochodzą z archiwów CA obu wydań. W Gold uwzględniono także poprawki z dv2patch i langpatch.</p>
      <p>Wspólne obiekty mają polskie nazwy i opisy z AN2 PL. Przy wpisach Gold podajemy też nazwę angielską.
        Kategorie i część brakujących nazw opracowano dla katalogu. Teksty misji pochodzą z wybranego wydania.</p>
      <p>Poza kampaniami lista grupuje wpisy o tej samej nazwie. Liczby przy ludach mogą obejmować te same obiekty.
        Czasy podano w jednostkach z plików gry. Porównanie obejmuje parametry, koszty, wymagania, produkcję, badania i szkolenie.</p>
      <button className={s.source} onClick={()=>dialog.current.close()}>Zamknij</button>
    </dialog>
  </>;
}

export default function AlienNations() {
  const base = useBaseUrl("/alien-nations/");
  const [data,setData] = useState(null);
  useEffect(()=>{
    readFile(base+"katalog.json.gz").then(setData).catch(()=>setData(false));
  },[base]);
  return <Layout title="Alien Nations 2 – Księga ludów">
    <main className={s.root+" "+a.root}>
      {data ? <Catalog data={data} base={base}/> : <p className={s.notice}>
        {data===false?"Nie udało się wczytać katalogu. Odśwież stronę i spróbuj ponownie.":"Wczytywanie katalogu…"}</p>}
    </main>
  </Layout>;
}
