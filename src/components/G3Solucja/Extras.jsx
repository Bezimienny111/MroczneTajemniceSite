import React,{useEffect,useMemo,useRef,useState} from 'react'
import {createPortal} from 'react-dom'
import {norm} from './guide.mjs'
import {comparison,rewardFilters,rewards,usesOf} from './extras.mjs'

const alpha=(a,b)=>a.localeCompare(b,'pl')
const signed=n=>n>0?'+'+n:'−'+Math.abs(n)
const itemLink=id=>'#przedmioty/'+encodeURIComponent(id)

export const FilterSlot=React.createContext(null)

export function QuickFilters({label,options,value,change}){
 const {host,section}=React.useContext(FilterSlot)
 const [open,toggle]=useState(true)
 const entries=Array.isArray(options)?options.map(k=>[k,k]):Object.entries(options)
 const active=entries.find(([k])=>k===value)?.[1]||'Wszystko'
 const selected=useRef(null)
 useEffect(()=>{
  const button=selected.current
  if(!open||!button)return
  const bar=button.parentElement
  if(bar.scrollWidth>bar.clientWidth)bar.scrollLeft=button.offsetLeft-(bar.clientWidth-button.offsetWidth)/2
 },[host,open,value])
 if(!host)return null
 return createPortal(<div className="quickFilters">
  <button className="quickToggle" aria-expanded={open} aria-controls="quickOptions" onClick={()=>toggle(!open)}>
   <b>{section}</b><span className="quickLabel"> {label}</span>{!open&&' · '+active} <span aria-hidden="true">{open?'▴':'▾'}</span>
  </button>
  <div id="quickOptions" role="group" aria-label={section+' · '+label} hidden={!open}>
   {[['','Wszystko'],...entries].map(([key,title])=>
    <button key={key} ref={value===key?selected:null} aria-pressed={value===key} onClick={()=>change(key)}>{title}</button>)}
  </div>
 </div>,host)
}

export function Uses({row,g}){
 const {tasks,recipes}=useMemo(()=>usesOf(g,row.id),[g,row.id])
 if(!tasks.length&&!recipes.length)return null
 function links(list,prefix){
  return <ul className="useLinks">{list.map((r,j)=><li key={j}>
   <b>{r.count||'?'} × </b><a href={'#'+prefix+encodeURIComponent(r.id)}>{r.name}{r.variant&&' · '+r.variant}</a>
  </li>)}</ul>
 }
 return <section><h2>Do czego służy</h2>
  {tasks.length>0&&<>
   <p className="alertNote">Przed sprzedażą sprawdź, czy potrzebujesz tego przedmiotu do zadania.</p>
   <h3>Zadania dostawy · {tasks.length}</h3>{links(tasks,'')}
  </>}
  {recipes.length>0&&<details open={recipes.length<=5}><summary>Przepisy · {recipes.length}</summary>
   <p className="hint">Ilości na jedno wykonanie przepisu.</p>{links(recipes,'przepisy/')}
  </details>}
 </section>
}

const gear=['Broń','Tarcze','Hełmy','Pancerze','Pierścienie','Amulety']
export function Compare({row,g}){
 const [query,search]=useState(''),[id,pick]=useState('')
 if(!gear.includes(row.category))return null
 const other=g.items.get(id)
 const words=norm(query).split(/\s+/)
 const options=Array.from(g.items.values()).filter(r=>r.id!==row.id&&r.category===row.category&&words.every(w=>r.search.includes(w)))
  .sort((a,b)=>Number(b.name===row.name)-Number(a.name===row.name)||alpha(a.name,b.name))
 const label=r=>[r.name,r.damage!=null&&r.damage+' obr.',r.source,r.gold!=null&&r.gold+' złota'].filter(Boolean).join(' · ')
 const seen=new Map()
 return <details className="compare"><summary>Porównaj wyposażenie</summary>
  <div className="comparePick">
   <input type="search" aria-label="Wyszukaj do porównania" placeholder="Nazwa lub mod…" value={query} onChange={e=>{search(e.target.value);pick('')}}/>
   <select aria-label="Drugi przedmiot" value={id} onChange={e=>pick(e.target.value)}>
    <option value="">{options.length?'Wybierz drugi przedmiot · '+options.length:'Brak wyników'}</option>
    {options.map(r=>{
     const title=label(r),n=(seen.get(title)||0)+1
     seen.set(title,n)
     return <option key={r.id} value={r.id}>{title}{n>1?' · wariant '+n:''}</option>
    })}
   </select>
   <button className="secondary" onClick={()=>{search('');pick('')}}>Wyczyść</button>
  </div>
  {other&&<>
   <div className="compareGrid" role="table" aria-label="Porównanie wyposażenia">
    <div role="row"><b role="columnheader">Parametr</b><b role="columnheader">{row.name}</b>
     <b role="columnheader"><a href={itemLink(other.id)}>{other.name}</a></b></div>
    {comparison(row,other).map(({label,a,b,delta})=><div role="row" key={label}>
     <span role="rowheader">{label}</span>
     <span role="cell" className={delta>0?'better':''}>{a??'—'}</span>
     <span role="cell" className={delta<0?'better':''}>{b??'—'}</span>
    </div>)}
   </div>
   <p className="hint">Wyróżniono wyższe obrażenia i premie oraz niższe wymagania. Wybierz nazwę drugiego przedmiotu, aby sprawdzić, gdzie go zdobyć.</p>
  </>}
 </details>
}

function Gains({gains,target,city}){
 const options=new Map()
 for(const {option,name,amount,kind} of gains){
  if(!options.has(option))options.set(option,new Map())
  options.get(option).set(name+amount,{name,amount,kind})
 }
 return <div>{Array.from(options,([option,lines])=><div key={option}>
  {option?<small>Rozmowa · {option}</small>:options.size>1&&<small>Za ukończenie</small>}
  {Array.from(lines,([id,v])=><div key={id} className={(v.kind==='Miasto'&&city?city===v.name:target===v.kind||target===v.kind+'/'+v.name)?'highlight':''}>
   <b className={v.amount<0?'repLoss':''}>{signed(v.amount)}</b> · {v.name}
  </div>)}
 </div>)}</div>
}

export function Reputation({g}){
 const rows=useMemo(()=>rewards(g),[g])
 const [query,search]=useState(''),[target,choose]=useState(''),[onlyTime,timed]=useState(false)
 const [sort,order]=useState('gain'),[limit,more]=useState(60)
 const [region,setRegion]=useState(''),[city,setCity]=useState('')
 const {filtered,regions,cities,values,hasXP,hasTime,matches}=rewardFilters(rows,{query,target,region,city,onlyTime})
 const factions=values('Frakcja'),stats=values('Cecha')
 const groups={}
 if(values('Miasto').length||target==='Miasto')groups.Miasto='Miasta'
 if(factions.length||target==='Frakcja')groups.Frakcja='Frakcje'
 if(stats.length||target==='Cecha')groups.Cecha='Premie do cech'
 if(hasXP)groups.xp='Punkty doświadczenia'
 const best=r=>target==='xp'?r.xp:Math.max(...r.gains.filter(matches).map(v=>v.amount),0)
 filtered.sort((a,b)=>(sort==='xp'?b.xp-a.xp:sort==='gain'?best(b)-best(a):0)||alpha(a.title,b.title))
 function reset(){search('');choose('');setRegion('');setCity('');timed(false);order('gain');more(60)}
 function changeTarget(value){choose(value);more(60)}
 return <>
 <QuickFilters label="Nagrody" options={groups}
  value={target.split('/')[0]} change={changeTarget}/>
 <div className="workspace rewardsPage">
  <div className="libControls reputation">
   <div className="libTitle">
    <h2>Reputacja i nagrody</h2><small role="status">Znaleziono · {filtered.length}</small>
    <div className="factions" role="group" aria-label="Reputacja frakcji">
     {factions.map(name=>{
      const key='Frakcja/'+name
      return <button key={key} aria-pressed={target===key} onClick={()=>changeTarget(target===key?'':key)}>{name}</button>
     })}
    </div>
    <button onClick={reset}>Wyczyść</button>
   </div>
   <input type="search" aria-label="Szukaj nagrody" placeholder="Zadanie, miejsce lub nagroda…" value={query} onChange={e=>{search(e.target.value);more(60)}}/>
   <select aria-label="Region" value={region} onChange={e=>{setRegion(e.target.value);setCity('');more(60)}}>
    <option value="">Wszystkie regiony</option>
    {regions.map(name=><option key={name}>{name}</option>)}
   </select>
   <select aria-label="Miasto" value={city} onChange={e=>{setCity(e.target.value);more(60)}}>
    <option value="">Wszystkie miasta</option>
    {cities.map(name=><option key={name}>{name}</option>)}
   </select>
   <select aria-label="Rodzaj nagrody" value={target} onChange={e=>changeTarget(e.target.value)}>
    <option value="">Wszystkie nagrody</option>
    {Object.entries(groups).map(([kind,label])=><option value={kind} key={kind}>{label}</option>)}
    {factions.length>0&&<optgroup label="Reputacja frakcji">{factions.map(name=><option value={'Frakcja/'+name} key={name}>{name}</option>)}</optgroup>}
    {stats.length>0&&<optgroup label="Premia do cechy">{stats.map(name=><option value={'Cecha/'+name} key={name}>{name}</option>)}</optgroup>}
   </select>
   <select aria-label="Sortowanie nagród" value={sort} onChange={e=>order(e.target.value)}>
    <option value="gain">Największa premia</option><option value="xp">Najwięcej PD</option><option value="name">Nazwa od A do Z</option>
   </select>
   <label className="switch"><input type="checkbox" checked={onlyTime} disabled={!onlyTime&&!hasTime} onChange={e=>{timed(e.target.checked);more(60)}}/>Z limitem czasu</label>
  </div>
  <div className="rewardList">
   <p className="hint">{target==='Miasto'?'Lokalizacja wskazuje miejsce zmiany reputacji.':'Lokalizacja obejmuje miejsce zadania i miasta, w których zmienia się reputacja.'} Wybory w rozmowach mogą się wykluczać.</p>
   {filtered.slice(0,limit).map(r=><div key={r.id} className="rewardRow">
    <div><small>{r.place}{r.time&&' · Limit czasu · '+r.time}</small>
     <a href={'#'+encodeURIComponent(r.id)}>{r.title}</a>{r.variant&&<small>{r.variant}</small>}</div>
    <Gains gains={r.gains} target={target} city={city}/>
    <strong>{r.xp?r.xp+' PD':'—'}</strong>
   </div>)}
   {!filtered.length&&<p>Brak zadań spełniających te warunki.</p>}
   {filtered.length>limit&&<button className="secondary" onClick={()=>more(limit+60)}>Pokaż więcej ↓</button>}
  </div>
 </div>
 </>
}
