import React, { useEffect, useMemo, useRef, useState } from "react";
import Layout from "@theme/Layout";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { catalogIndex, progression, unitRows } from "../components/rozwoj.mjs";
import MissionMap from "../components/MissionMap";
import CardArt from "../components/CardArt";
import CombatHelp from "../components/CombatHelp";
import UnitPreview from "../components/UnitPreview";
import { FilterBar, Icon, norm, readFile, symbols } from "../components/CatalogUI";
import s from "./disciples.module.css";

const labels = { be:"Bunt Elfów", mp:"Mroczne Proroctwo", dn:"Dzieje Nevendaar" };
const pageSize = 60;

function Art({card}) {
  return card.art ? <CardArt digest={card.art}/> : <Icon name={card.section}/>;
}

function Entry({card, active=false, onClick, listRow=false}) {
  const variants = listRow && card.variantIds?.length;
  return <button className={s.entry} onClick={onClick} aria-current={active} data-id={card.id}>
    <span className={s.thumb}><Art card={card}/></span>
    <span><b>{card.name}</b>{card.dnOnly && !variants && <span className={s.mark} title="Tylko w Dziejach Nevendaar">DN</span>}
      {card.modes && <span className={s.modeTag} title="Zmiana ataku">⇄</span>}
      <em>{card.stats.Misja || card.group}{variants ? " · "+variants+" warianty" :
        card.variantLabel ? " · "+card.variantLabel : card.stats.Poziom && " · Poz. "+card.stats.Poziom}
        {card.stats["Pozycja X, Y"] && " · ("+card.stats["Pozycja X, Y"]+")"}</em></span><i>›</i>
  </button>;
}

function EditionBadge({edition}) {
  return <span className={s.edition} data-version={edition}>{labels[edition]}</span>;
}

function Comparison({card, current, index, edition}) {
  const codes = Object.keys(index).filter(code => index[code].get(card.id)?.section===card.section);
  if (codes.length<2) return null;
  const variants = codes.map(code=>code===edition ? {...card,...current} : index[code].get(card.id));
  if (card.section==="Postacie" && variants.some(r=>r.name!==card.name || r.group!==card.group || r.series!==card.series)) {
    return <p className={s.warning}>To samo ID wskazuje inną nazwę postaci lub inny scenariusz. Porównanie pominięto.</p>;
  }
  const cells = variants.map(r=>({
    Nazwa:r.name, Grupa:r.group, ...r.stats, Opis:r.desc, Zestaw:r.set,
    ...Object.fromEntries(Object.entries(r.links).filter(([k])=>!["Pozostałe elementy","Przedmioty w tym miejscu"].includes(k)).map(([k,ids])=>[k,ids.join(", ")]))
  }));
  const keys = [...new Set(cells.flatMap(v=>Object.keys(v)))].filter(k=>new Set(cells.map(v=>v[k] || "")).size>1);
  if (!keys.length) return <p className={s.same}>Wyświetlane pola są zgodne w dostępnych wersjach.</p>;
  const highlight = code => code===edition ? s.chosen : undefined;
  return <section><h3>Różnice między wersjami</h3>
    <div className={s.overflow}><table>
      <thead><tr><th>Pole</th>{codes.map(c=><th key={c} className={highlight(c)}>{labels[c]}</th>)}</tr></thead>
      <tbody>{keys.map(k=><tr key={k}><th scope="row">{k}</th>
        {cells.map((v,i)=><td key={codes[i]} className={highlight(codes[i])}>
          {v[k] ? <CombatHelp label={k} value={v[k]} stats={variants[i].stats}/> : "—"}
        </td>)}
      </tr>)}</tbody>
    </table></div>
  </section>;
}

function ProgressionTree({card, records, edition, choose}) {
  const tree = progression(card,records);
  const viewport = useRef(null);
  useEffect(()=>{
    const box = viewport.current;
    if (!box) return;
    const active = box.querySelector('[aria-current=true]');
    box.scrollLeft = active.offsetLeft - (box.clientWidth-active.offsetWidth)/2;
  },[card.id]);
  if (!tree) return null;
  const buildings = card.section==="Budynki";
  const marked = tree.nodes.some(n=>n.record.dnOnly);
  const width = 156, gap = 34;
  const height = marked ? 122 : tree.nodes.some(n => n.record.stats.Koszt?.includes("·")) ? 164 : 96;
  const left = node => node.column*(width+gap);
  const center = node => (node.row+0.5)*height;
  const graphWidth = tree.depth*(width+gap)+width;
  return <section>
    <h3 className={s.treeTitle}>{buildings ? "Drzewo budynków" : "Drzewo awansów"}
      {!buildings && <EditionBadge edition={edition}/>}
    </h3>
    {marked && !card.dnOnly && <p className={s.legend}><span className={s.mark}>DN</span> Tylko w Dziejach Nevendaar</p>}
    <div className={s.tree} ref={viewport}>
      <div className={s.graph} style={{width:graphWidth,height:tree.leaves*height}}>
        <svg width={graphWidth} height={tree.leaves*height} aria-hidden="true">
          {[...tree.edges].sort((a,b)=>a.active-b.active).map(({from,to,active})=>
            <path key={to.record.id} className={active?s.path:undefined}
              d={`M${left(from)+width} ${center(from)} h${gap/2} V${center(to)} h${gap/2}`}/>)}
        </svg>
        {tree.nodes.map(node=>{
          const r = node.record;
          return <button key={r.id} className={node.active?s.path:undefined} data-dn={r.dnOnly}
            style={{width,left:left(node),top:center(node)}} data-id={r.id}
            aria-current={r.id===card.id} onClick={()=>choose(r)} title={r.name+" · "+r.id}>
            <span className={s.thumb}><Art card={r}/></span>
            <span>{r.name}<em>{buildings?r.stats.Koszt:"Poz. "+r.stats.Poziom}</em></span>
            {r.dnOnly && <strong className={s.banner}>{labels.dn}</strong>}
          </button>;
        })}
      </div>
    </div>
  </section>;
}

function ItemSet({card, records, open}) {
  if (!card.set) return null;
  const members = card.links["Pozostałe elementy"];
  return <section className={s.itemSet}>
    <h3>{card.set}</h3>
    {Object.entries(card.bonuses).map(([count,text])=>
      <div key={count} className={s.bonus}><b>{count} części</b><span>{text}</span></div>)}
    {members.length ? <div className={s.links}>
      {members.map(id=><Entry key={id} card={records.get(id)} onClick={()=>open("Przedmioty",id,sets,card.set)}/>)}
    </div> : <p>W tej wersji brak pozostałych części z nazwą tego zestawu.</p>}
  </section>;
}

function Locations({locations, open}) {
  if (!locations) return null;
  return <section className={s.locations}>
    <h3>Gdzie znaleźć przedmiot</h3>
    <p>Stałe miejsca zapisane w misjach. Wybierz misję, aby zobaczyć jej postacie.</p>
    {Object.entries(locations).map(([series,missions])=>
      <details key={series} open={Object.keys(locations).length===1}>
        <summary>{series} <span>({Object.keys(missions).length})</span></summary>
        {Object.entries(missions).sort(([a],[b])=>a.localeCompare(b,"pl",{numeric:true})).map(([title,places])=>
          <div key={title}>
            <button onClick={()=>open("Postacie",null,series,title)}>{title} ›</button>
            {places.map(({label,site})=>site ?
              <button className={s.place} key={site} onClick={()=>open("Budynki",site,"Neutralne")}>{label} ›</button> :
              <span className={s.place} key={label}>{label}</span>)}
          </div>)}
      </details>)}
  </section>;
}

function Detail({card, index, edition, open, choose, locate}) {
  const [mode,setMode] = useState(0);
  const variants = [card,...(card.modes || [])];
  const current = variants[mode];
  const model = card.section==="Postacie" ? index[edition].get(card.links["Typ jednostki"]?.[0]) : current;
  const fields = Object.entries(current.stats);
  const attack = fields.findIndex(([k])=>k==="Atak");
  const groups = attack>0 ? [["Charakterystyka",fields.slice(0,attack)],["Walka",fields.slice(attack)]] :
    [["Charakterystyka",fields]];
  return <>
    <div className={s.hero}>
      <div className={s.portraitPanel}>
        <div className={s.portrait}><Art card={card}/></div>
        {model?.animations && <UnitPreview key={edition+model.id} name={card.name} animations={model.animations}/>}
      </div>
      <div className={s.bio}>
        <div className={s.identity}>
          {card.section==="Jednostki" && <EditionBadge edition={edition}/>}
          <small>{[card.series,card.group,card.subgroup].filter(Boolean).join(" › ")}</small>
        </div>
        <h1>{card.name}</h1>
        {card.variantIds && <div role="group" aria-label="Wariant jednostki" className={s.modes}>
          {card.variantIds.map(id=>{
            const unit = index[edition].get(id);
            return <button key={id} title={id} aria-pressed={id===card.id} onClick={()=>choose(unit)}>
              {unit.variantLabel} {unit.dnOnly && <span className={s.mark}>DN</span>}
            </button>;
          })}
        </div>}
        {card.dnOnly && <p className={s.legend}><span className={s.mark}>DN</span> {card.variantIds ? "Ten wariant występuje tylko w Dziejach Nevendaar" : "Tylko w Dziejach Nevendaar"}</p>}
        {current.desc && <p>{current.desc}</p>}
        {card.effects?.length>0 && <div className={s.effects} aria-label="Typy bonusów">
          {card.effects.map(effect=><span key={effect}><CombatHelp label={effect} value={effect} stats={current.stats}/></span>)}
        </div>}
        {card.modes && <div role="group" aria-label="Tryb ataku" className={s.modes}>
          {variants.map((v,i)=><button key={v.id} aria-pressed={i===mode} title={v.id}
            onClick={()=>setMode(i)}>{i+1} · {v.stats.Atak}{v.stats["Atak II"] && " + "+v.stats["Atak II"]}
            {v.stats["Typ ataku"] && variants.every(m=>m.stats.Atak===v.stats.Atak) && " · "+v.stats["Typ ataku"]}</button>)}
        </div>}
        <code>{current.id}</code>
        {card.mapId && <button className={s.locate} onClick={()=>locate(card)}><Icon name="Mapy"/>Pokaż na mapie</button>}
      </div>
    </div>
    <ProgressionTree card={card} records={index[edition]} edition={edition} choose={choose}/>
    <ItemSet card={card} records={index[edition]} open={open}/>
    <Locations locations={card.locations} open={open}/>
    <div className={s.stats}>{groups.map(([name,items])=>
      <section key={name}><h3>{name}</h3><dl>
        {items.map(([k,v])=><div key={k}><dt>{k}</dt><dd>
          <CombatHelp label={k} value={v} stats={current.stats}/>
        </dd></div>)}
      </dl></section>)}</div>
    {current.abilities?.length>0 && <section><h3>Zdolności specjalne</h3>
      {current.abilities.map((text,i)=><p key={i}>{text}</p>)}
    </section>}
    <Comparison card={card} current={current} index={index} edition={edition}/>
    {Object.entries(card.links).map(([label,ids])=>{
      const targets = ids.map(id=>index[edition].get(id)).filter(t=>t && t.section!==card.section);
      return targets.length ? <section key={label}><h3>{label==="Odblokowuje"?"Odblokowane jednostki":label}</h3>
        <div className={s.links}>{targets.map(t=><Entry key={t.id} card={t} onClick={()=>open(t.section,t.id)}/>)}</div>
      </section> : null;
    })}
  </>;
}

const primary = r=>r.series || r.group;
const secondary = r=>r.series ? r.group : r.subgroup || r.set;
const sets = "Zestawy";
const bonusTypes = r=>new Set((r.effects || []).map(tag=>tag.split(" · ")[0]));
const targets = (r,type)=>(r.effects || []).filter(tag=>tag.startsWith(type+" · ")).map(tag=>tag.split(" · ")[1]);

function matchingBonus(rows,bonus,target) {
  if (!bonus) return rows;
  return rows.filter(r=>target ? r.effects?.includes(bonus+" · "+target) : bonusTypes(r).has(bonus));
}

function GroupButtons({title,rows,group,change,level=1,values}) {
  const field = level===1 ? primary : secondary;
  const counts = new Map();
  for (const r of unitRows(rows,null,level===2)) {
    for (const key of values ? values(r) : [field(r)]) counts.set(key,(counts.get(key)||0)+1);
  }
  if (level===1 && rows.some(r=>r.set)) counts.set(sets,rows.filter(r=>r.set).length);
  const sorted = [...counts].sort(([a],[b])=>a.localeCompare(b,"pl",{numeric:true}));
  const options = [["",unitRows(rows).length], ...sorted];
  return <FilterBar {...{title,options,group,change,level}}/>;
}

function useData(file, enabled=true) {
  const url = useBaseUrl("/disciples/"+file);
  const [data,setData] = useState(null);
  const [error,setError] = useState(false);
  useEffect(()=>{
    if (!enabled || data || error) return;
    const controller = new AbortController();
    readFile(url,controller.signal).then(result=>{
      if (!controller.signal.aborted) setData(result);
    }).catch(()=>{if (!controller.signal.aborted) setError(true);});
    return ()=>controller.abort();
  },[url,enabled,data,error]);
  const status = error ? <p role="alert">Nie udało się odczytać danych. <button className={s.source}
    onClick={()=>setError(false)}>Spróbuj ponownie</button></p> : <p role="status">Wczytywanie danych…</p>;
  return {data,status};
}

function Mission({file,...props}) {
  const {data,status} = useData(file);
  return data ? <MissionMap map={data} {...props}/> : status;
}

function Catalog({initial,counts}) {
  const [section,setSection] = useState("Jednostki");
  const people = useData("postacie.json.gz", section==="Postacie");
  const waiting = section==="Postacie" && !people.data;
  const versions = useMemo(()=>people.data ? Object.fromEntries(Object.entries(initial).map(([v,rows])=>
    [v,{...rows,Postacie:people.data[v]}])) : initial,[initial,people.data]);
  const index = useMemo(()=>catalogIndex(versions),[versions]);
  const codes = Object.keys(index);
  const [edition,setEdition] = useState(index.dn ? "dn" : codes[0]);
  const [selected,setSelected] = useState("G000UU0002");
  const [marker,setMarker] = useState(null);
  const [query,setQuery] = useState("");
  const [group,setGroup] = useState("");
  const [subgroup,setSubgroup] = useState("");
  const [bonus,setBonus] = useState("");
  const [target,setTarget] = useState("");
  const [sort,setSort] = useState(false);
  const dialog = useRef(null);
  const list = useRef(null);
  const detail = useRef(null);
  const source = versions[edition]?.[section]?.length ? edition : codes.find(c=>versions[c][section]?.length) || edition;
  const records = useMemo(()=>section==="Jednostki" ?
    versions[source][section].map(r=>index[source].get(r.id)) : versions[source][section],
    [versions,index,source,section]);
  const searched = useMemo(()=>{
    const q = norm(query.trim());
    const effectQuery = q.replace(/\s+(na|przed)\s+/g," ");
    return q ? records.filter(r=>r.effects?.some(tag=>norm(tag.replace(" · "," ")).includes(effectQuery)) ||
      Object.values(index).some(entries=>{
      const variant = entries.get(r.id);
      return variant && norm([variant.name,r.id,variant.set,(variant.series || variant.file) && variant.group,variant.series, ...(variant.modes || []).map(m=>m.id)].join(" ")).includes(q);
    })) : records;
  },[records,query,index]);
  const grouped = useMemo(()=>group ? searched.filter(r=>group===sets ? r.set : primary(r)===group) : searched,[searched,group]);
  const scoped = useMemo(()=>subgroup ? grouped.filter(r=>secondary(r)===subgroup) : grouped,[grouped,subgroup]);
  const withBonus = useMemo(()=>matchingBonus(scoped,bonus,""),[scoped,bonus]);
  const filtered = useMemo(()=>{
    const rows = unitRows(target ? matchingBonus(withBonus,bonus,target) : withBonus,selected);
    return sort ? [...rows].sort((a,b)=>a.name.localeCompare(b.name,"pl")) : rows;
  },[withBonus,bonus,target,sort,selected]);
  const id = selected || filtered[0]?.id;
  const card = index[edition]?.get(id);
  const alternative = codes.find(c=>index[c].has(id));
  const position = filtered.findIndex(r=>r.id===id);
  const start = Math.floor(Math.max(position,0)/pageSize)*pageSize;

  useEffect(()=>{
    const active = list.current.querySelector('[aria-current=true]');
    const box = list.current;
    if (!active) box.scrollTop = 0;
    else if (active.offsetTop<box.scrollTop || active.offsetTop+active.offsetHeight>box.scrollTop+box.clientHeight) {
      box.scrollTop = Math.max(0,active.offsetTop-70);
    }
  },[section,edition,query,group,subgroup,bonus,target,sort,start,id]);
  function changeBonus(value) {
    setBonus(value);
    setTarget("");
    setSelected(null);
  }
  function showCard(nextId) {
    if (detail.current.getBoundingClientRect().top < 60) detail.current.scrollIntoView({block:"start"});
    setSelected(nextId);
  }
  function reconcileFilters(record) {
    if (!record || (group===sets ? !record.set : primary(record)!==group)) {
      setGroup("");
      setSubgroup("");
    } else if (secondary(record)!==subgroup) setSubgroup("");
  }
  function choose(record) {
    reconcileFilters(record);
    if (!searched.some(r=>r.id===record.id)) setQuery("");
    setSelected(record.id);
  }
  function open(next, nextId, parent="", child="") {
    setMarker(null);
    changeBonus("");
    setSection(next);
    setGroup(parent);
    setSubgroup(child);
    setQuery("");
    showCard(nextId);
  }
  function locate(record) {
    open("Mapy",record.mapId,index[edition].get(record.mapId).group);
    setMarker(record.id);
  }
  function changeEdition(next) {
    changeBonus("");
    if (section==="Mapy" && versions[next]?.Mapy && !index[next].has(id)) {
      setEdition(next);
      open("Mapy");
      return;
    }
    const nextId = index[next]?.has(id) ? id : card?.variantIds?.find(key=>index[next]?.has(key)) || id;
    if (nextId!==id && !searched.some(r=>r.id===nextId)) setQuery("");
    setEdition(next);
    reconcileFilters(index[next]?.get(nextId));
    setSelected(nextId);
  }
  return <div className={s.root}>
    <header>
      <div className={s.brand}>
        <svg viewBox="0 0 56 60" aria-hidden="true"><path d="M28 2 47 14 51 9 48 36 28 56 8 36 5 9 9 14Z M9 14l19 11 19-11M28 4v48M12 19l3 15 9 9-4-15zm32 0-3 15-9 9 4-15z"/><path fill="currentColor" d="m28 10 5 11-5 18-5-18Z"/></svg>
        <div><small>DISCIPLES II</small><strong>Kodeks Nevendaaru</strong></div>
      </div>
        <div className={s.bar}><span className={s.caption}>Wersja gry</span>
          <div className={s.switcher} role="group" aria-label="Wersja gry">
            {Object.entries(labels).map(([c,label])=><button key={c} data-code={c} aria-pressed={c===edition}
              title={!versions[c]?"Brak źródła":index[c].has(id)?"Dostępny wpis":"Brak wpisu"}
              className={index[c]?.has(id)?s.ready:undefined} onClick={()=>changeEdition(c)}>{label}</button>)}
          </div>
        </div>
      <button className={s.source} onClick={()=>dialog.current.showModal()}>Źródła danych</button>
    </header>
    <div className={s.ribbon}>
      <nav aria-label="Katalog">{Object.keys(symbols).filter(k=>k==="Postacie" || codes.some(c=>versions[c][k]?.length)).map(k=>
        <button key={k} aria-current={section===k} onClick={()=>open(k)}><Icon name={k}/>{k}</button>)}</nav>
      <GroupButtons key={section} title={section==="Mapy" || section==="Postacie" ? "Kampania lub saga" : section==="Przedmioty" ? "Kategoria" : "Frakcja"}
        rows={matchingBonus(searched,bonus,target)} group={group} change={value=>{setGroup(value);setSubgroup("");setSelected(null);}}/>
      {group && section!=="Mapy" && (section!=="Przedmioty" || group===sets) && <GroupButtons key={section+group} level={2}
        title={group===sets ? "Komplet" : section==="Postacie" ? "Scenariusz" : section==="Jednostki" && group!=="Neutralny" ? "Drzewko" : "Kategoria"}
        rows={matchingBonus(grouped,bonus,target)} group={subgroup} change={value=>{setSubgroup(value);setSelected(null);}}/>}
      {section==="Przedmioty" && (bonus || scoped.some(r=>r.effects)) &&
        <GroupButtons title="Typ bonusu" level={3} rows={scoped} values={bonusTypes} group={bonus} change={changeBonus}/>}
      {(bonus==="Odporność" || bonus==="Ochrona") &&
        <GroupButtons key={bonus} title={bonus==="Odporność" ? "Odporność na" : "Ochrona przed"} level={4}
          rows={withBonus} values={r=>targets(r,bonus)} group={target}
          change={value=>{setTarget(value);setSelected(null);}}/>}
      <div className={s.controls}>
        <h2>{section}</h2>
        <span className={s.count} role="status">Znaleziono · {filtered.length} / {unitRows(records).length}</span>
        <label className={s.search}><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>
          <input type="search" value={query} onChange={e=>{setQuery(e.target.value);setSelected(null);}}
            placeholder={section==="Przedmioty" ? "Nazwa, ID lub bonus, np. odporność na ogień" : "Szukaj po nazwie lub ID"}
            aria-label={section==="Przedmioty" ? "Szukaj po nazwie, ID lub bonusie" : "Szukaj po nazwie lub ID"}/>
        </label>
        <button title="Zmień kolejność" aria-label="Sortowanie alfabetyczne" aria-pressed={sort}
          onClick={()=>{setSort(!sort);setSelected(id);}}>A–Z ↓</button>
        <button onClick={()=>{setSort(false);open(section);}}>Wyczyść</button>
      </div>
    </div>
    <div className={s.workspace}>
      <aside>
        <div className={s.list} ref={list}>
          {!versions[edition]?.[section] && <p className={s.warning}>Lista z bazy „{labels[source]}”</p>}
          {!waiting && !filtered.length && <p className={s.empty}>Brak wyników</p>}
          {start>0 && <button className={s.more} onClick={()=>setSelected(filtered[start-1].id)}>Poprzednia strona ↑</button>}
          {filtered.slice(start,start+pageSize).map(r=><Entry key={r.id} card={index[source].get(r.id)} listRow
            active={r.id===id} onClick={()=>showCard(r.id)}/>)}
          {start+pageSize<filtered.length && <button className={s.more} onClick={()=>setSelected(filtered[start+pageSize].id)}>Następna strona ↓</button>}
        </div>
      </aside>
      <article>
        <div key={edition+section} ref={detail} className={s.detail} aria-live="polite">
          {waiting ? people.status :
            card?.file ? <Mission key={card.file} file={card.file} records={index[edition]} focusId={marker} open={open}/> :
            card ? <Detail key={card.id} card={card} index={index} edition={edition} open={open} choose={choose} locate={locate}/> :
            alternative ? <div className={s.notice}>
              <small>{index[alternative].get(id).name} · {id}</small><h2>{labels[edition]}</h2>
              <p>{index[edition] ? "W zaimportowanym katalogu nie ma wpisu o tym ID." : "Brak osobnej bazy tej wersji."}</p>
              <button onClick={()=>changeEdition(alternative)}>Pokaż wpis · {labels[alternative]}</button>
              <button onClick={()=>dialog.current.showModal()}>Źródła danych</button>
            </div> : <div className={s.notice}><h2>Brak pasujących wpisów</h2>
              <button onClick={()=>open(section)}>Wyczyść filtry</button></div>}
        </div>
      </article>
    </div>
    <dialog ref={dialog}>
      <form method="dialog"><button className={s.close} aria-label="Zamknij">×</button></form>
      <small>KODEKS NEVENDAARU</small><h2>Źródła danych</h2>
      <div className={s.status}>{Object.entries(labels).map(([c,label])=>
        <div className={s.line} key={c}><b>{label}</b><span>{counts[c] ? counts[c]+" wpisów" : "brak źródła"}</span></div>)}</div>
      <p>Katalog powstaje z lokalnych tabel gry, sag CSG i scenariuszy SG. Porównanie korzysta z kategorii i ID. Postacie to nazwani dowódcy oddziałów. Obiekty neutralne pochodzą z kampanii i sag. Symbol ⇄ oznacza kilka trybów ataku.</p>
      <p>Typy bonusów pochodzą z modyfikatorów i rozpoznanych reguł Lua. Ochrona działa jednorazowo, odporność stale. Niektóre efekty wymagają zestawu, poziomu lub spełnienia innych warunków.</p>
    </dialog>
  </div>;
}

export default function Disciples() {
  const {data,status} = useData("katalog.json.gz");
  return <Layout title="Disciples II" description="Porównaj jednostki, przedmioty, budynki, zaklęcia i postacie z różnych wersji Disciples II.">
    {data ? <Catalog initial={data.versions} counts={data.counts}/> : status}
  </Layout>;
}
