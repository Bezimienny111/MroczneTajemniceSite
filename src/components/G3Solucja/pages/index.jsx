import React,{useEffect,useMemo,useRef,useState} from 'react'
import Layout from '@theme/Layout'
import useBaseUrl from '@docusaurus/useBaseUrl'
import Walkthrough,{discord} from '../Walkthrough'
import WorldMap from '../WorldMap'
import Directory,{sections} from '../Directory'
import {FilterSlot,QuickFilters,Reputation} from '../Extras.jsx'
import {atlasSections} from '../atlas.mjs'
import {choices,facets,lessonPrices} from '../extras.mjs'
import {handbook} from '../catalog.mjs'
import {guide,lower,norm,questMatcher,selection} from '../guide.mjs'

const siteTitle='Gothic 3 Solucja Modpack'
const releaseName=version=>version?'Union+ '+version+' (od Sefaris)':'Union+ (od Sefaris)'
const presetLabel=key=>key.replaceAll('_',' ').replace(' & ',' + ')

function hashId(){
 try{return lower(decodeURIComponent(location.hash.slice(1)))}catch{return ''}
}

function Config({data,current,close,apply}){
 const ref=useRef(null)
 const [ids,set]=useState(current.ids)
 const [preset,setPreset]=useState(current.preset)
 const [alt,setAlt]=useState(current.alt)
 const [find,search]=useState('')
 const [error,warn]=useState('')
 const [only,onlySet]=useState(false)
 const [detail,inspect]=useState('')
 const stats=data.audit.mods.find(r=>r.id===detail&&r.alt===alt)
 const {order,issues}=useMemo(()=>selection(data,ids,false),[data,ids])
 useEffect(()=>{ref.current.showModal()},[])
 const active=order.map(m=>m.id)
 function clearSelection(){
  set([])
  setPreset('')
  search('')
  onlySet(false)
  inspect('')
  warn('')
  ref.current.querySelector('.modlist').scrollTop=0
 }
 function change(mod){
  if(!active.includes(mod.id)){
   const added=selection(data,[mod.id])
   const next=selection(data,[...active,...added.order.map(m=>m.id)],false)
   const problems=[...added.issues,...next.issues.filter(issue=>!issues.includes(issue))]
   if(problems.length){warn([...new Set(problems)].join(' · '));return}
   set(next.order.map(m=>m.id));warn('');return
  }
  const children=order.filter(x=>x.deps.map(lower).includes(lower(mod.id)))
  if(children.length){warn('Tego moda wymagają też inne wybrane mody · '+children.map(c=>c.title).join(', '));return}
  set(active.filter(id=>id!==mod.id));warn('')
 }
 async function loadFile(e){
  const file=e.target.files[0]
  if(!file)return
  try{
   if(file.size>500000)throw Error()
   const {modIds,name,inheritsFrom}=JSON.parse((await file.text()).replace(/^\uFEFF/,''))
   if(!Array.isArray(modIds)||modIds.some(id=>typeof id!=='string'))throw Error()
   const source=[name,inheritsFrom].find(key=>typeof key==='string'&&Object.hasOwn(data.presets,key))
   setPreset(source||'')
   set(modIds);warn('')
  }catch{warn('Wybierz preset.json zawierający listę modIds.')}
  finally{e.target.value=''}
 }
 return <dialog ref={ref} onCancel={close} aria-label="Twój modpack" className="settings">
  <div className="panelTop"><h2>Twój modpack</h2><button className="icon" aria-label="Zamknij" onClick={close}>×</button></div>
  <div className="presetRow">
   <select aria-label="Wybierz zestaw" value="" onChange={e=>{
    if(e.target.value==='empty')return clearSelection()
    setPreset(e.target.value)
    set(data.presets[e.target.value])
    warn('')
   }}>
    <option value="" disabled>Wczytaj zestaw…</option><option value="empty">Czysta gra</option>
    {Object.keys(data.presets).map(n=><option key={n} value={n}>{presetLabel(n)}</option>)}
   </select>
   <label className="secondary">Importuj preset.json<input hidden type="file" accept=".json" onChange={loadFile}/></label>
   <label><input type="checkbox" checked={alt} onChange={e=>setAlt(e.target.checked)}/> Balans alternatywny</label>
  </div>
  <p>Przy ręcznym wyborze dodajemy wymagane mody. Po imporcie sprawdź uwagi do zestawu.
   {preset&&<> Pliki zestawu · {presetLabel(preset)}</>}</p>
  <div className="presetRow"><input type="search" aria-label="Wyszukaj mod lub ID" value={find} onChange={e=>search(e.target.value)} placeholder="Wyszukaj mod lub ID…"/>
   <label><input type="checkbox" checked={only} onChange={e=>onlySet(e.target.checked)}/> Tylko aktywne · {active.length}</label></div>
  {error&&<div role="alert" className="alertNote">{error}</div>}
  {issues.length>0&&<details className="risk"><summary>Uwagi do zestawu · {issues.length}</summary>{issues.map(x=><p key={x}>{x}</p>)}</details>}
  {stats&&<div className="singleMod">
   <b>{stats.id}</b> <button aria-label="Zamknij analizę" onClick={()=>inspect('')}>×</button>
   <small>Względem gry z wymaganymi zależnościami · {stats.order.filter(id=>id!==detail).join(', ')||'brak zależności'}</small>
   <div>{Object.entries({added:'Nowe',modified:'Zmienione',removed:'Usunięte ID',dialogue:'Dialogi',asset:'Obiekty',text:'Teksty',reference:'Odwołania bez zadania'}).map(([key,title])=>
    <span key={key}>{title} <b>{stats.changes.filter(x=>x.state===key).length}</b></span>)}</div>
   {stats.changes.filter(c=>c.state==='removed').map(c=><small key={c.id}>Brak ID · {c.id}</small>)}
   {stats.changes.some(c=>!['reference','removed'].includes(c.state))?
    <button className="secondary" onClick={()=>apply({ids:stats.order,alt,preset:''},detail)}>Pokaż zadania tylko z tym modem i zależnościami →</button>:
    <small>Brak aktywnych zadań ze zmianą w badanych skryptach. Mod może wpływać na rozgrywkę przez inne pliki.</small>}
  </div>}
  <div className="modlist">{data.mods.filter(m=>(!only||active.includes(m.id))&&norm([m.id,m.title,m.folder,m.category].join(' ')).includes(norm(find))).map(m=>{
   const size=k=>Object.keys(m.normal[k]).length+(alt?Object.keys(m.alt[k]).length:0)
   return <div className="modRow" key={m.id}><label><input checked={active.includes(m.id)} type="checkbox" onChange={()=>change(m)}/>
    <span><b>{m.title}</b><small>{m.id} · {m.category}</small></span></label>
    <span className="modCounts">{size('q')||size('i')?size('q')+' zadań · '+size('i')+' dialogów':size('t')||size('lines')?'Teksty':'Bez plików zadań i dialogów'}
    <small>{[m.indirect.length?'Świat lub szablony':'',m.scripts.length?'Skrypty DLL':'',m.normal.other.length?'Plik BIN':''].filter(Boolean).join(' · ')}</small></span>
    <button className="inspect" aria-label={'Analizuj '+m.title} onClick={()=>inspect(detail===m.id?'':m.id)}>Analiza</button>
   </div>
  })}</div>
  <div className="panelBottom"><small>Wybór modów obowiązuje do odświeżenia strony.</small>
   <button type="button" className="secondary" onClick={clearSelection}>Wyczyść wybór</button>
   <button className="primary" onClick={()=>apply({ids:active,alt,preset:active.length?preset:''})}>Zastosuj · {active.length} modów</button></div>
 </dialog>
}

function Library({data,assets,onQuestView}){
 const release=releaseName(data.version)
 const [cfg,save]=useState({ids:data.presets.UltimateModPack||[],alt:false,preset:data.presets.UltimateModPack?'UltimateModPack':''})
 const [modal,open]=useState(false)
 const [expanded,expand]=useState(false)
 const [filterHost,setFilterHost]=useState(null)
 const [id,select]=useState(hashId)
 const [titleQuery,setTitleQuery]=useState('')
 const [detailQuery,setDetailQuery]=useState('')
 const [region,filter]=useState('')
 const [mod,focus]=useState('')
 const [status,show]=useState('')
 const [limit,more]=useState(75)
 const [mobile,list]=useState(!id)
 const [filtersOpen,toggleFilters]=useState(false)
 const results=useRef(null)
 const showMods=React.useCallback(()=>open(true),[])
 const g=useMemo(()=>({...handbook(guide(data,cfg.ids,cfg.alt,cfg.preset)),library:data.audit.library}),[data,cfg])
 const [section,selected]=id.split('/')
 const tab=Object.hasOwn(sections,section)?section:''
 const prices=useMemo(()=>['nauczyciele','umiejetnosci','zaklecia'].includes(tab)?lessonPrices(data,g,cfg.alt):null,[tab,g,data,cfg.alt])
 const directory=useMemo(()=>prices?{...g,prices,alt:cfg.alt}:g,[g,prices,cfg.alt])
 const preset=cfg.preset&&JSON.stringify(data.presets[cfg.preset])===JSON.stringify(cfg.ids)?cfg.preset:''
 const name=preset?presetLabel(preset):cfg.ids.length?'Własny zestaw':'Czysta gra'
 const changed=useMemo(()=>g.all.filter(q=>q.scripts.size).length,[g])
 const matches=questMatcher(titleQuery,detailQuery)
 const searching=!!(titleQuery.trim()||detailQuery.trim())
 const filtered=searching||region||mod||status
 const {shown,regions,counts,states}=useMemo(()=>{
  const found=g.all.filter(questMatcher(titleQuery,detailQuery))
  const checks={changed:q=>mod?q.scripts.has(mod):q.scripts.size,titled:q=>!q.noTitle,fallback:q=>q.noTitle}
  const available=facets(found,{
   region:q=>!region||q.region===region,
   mod:q=>!mod||q.mods.has(mod),
   status:q=>!status||checks[status](q)
  })
  const regions=choices(available('region').map(q=>q.region),region)
  const priority=r=>({Myrtana:1,Nordmar:2,Varant:3,Inne:5})[r]||4
  regions.sort((a,b)=>priority(a)-priority(b))
  const counts=new Map()
  for(const q of found){
   if(region&&q.region!==region||status&&status!=='changed'&&!checks[status](q))continue
   for(const key of status==='changed'?q.scripts:q.mods)counts.set(key,(counts.get(key)||0)+1)
  }
  const byStatus=available('status')
  const states=Object.entries({changed:'Zmienione',titled:'Tytuł z gry',fallback:'Tytuł zastępczy'})
   .filter(([key])=>key===status||byStatus.some(checks[key]))
  return {shown:available(),regions,counts,states}
 },[g,region,mod,status,titleQuery,detailQuery])
 const pinned=shown.find(q=>q.id===id)
 const missing=id&&!g.quests.has(id)&&!filtered
 const entry=missing?null:pinned||(!id&&!filtered&&g.quests.get('hamlar_gotoreddock')?.quest)||shown[0]
 const previous=missing?g.former(id):null
 const removed=searching&&!shown.length&&!region&&!mod&&!status?g.removed.map(([key])=>{
  const {title}=g.former(key)
  return {key,title,search:norm(key+' '+title)}
 }).filter(matches):[]
 function reset(){setTitleQuery('');setDetailQuery('');filter('');focus('');show('');more(75)}
 useEffect(()=>{if(results.current)results.current.scrollTop=0;more(75)},[region,status,mod,titleQuery,detailQuery])
 const lastView=useRef('')
 useEffect(()=>{
  if(!id){lastView.current='';return}
  if(!pinned||id===lastView.current)return
  lastView.current=id
  onQuestView?.(pinned.id,pinned.title)
 },[id,pinned,onQuestView])
 useEffect(()=>{
  const change=()=>{select(hashId());reset();list(!hashId());window.scrollTo(0,0)}
  window.addEventListener('hashchange',change)
  return ()=>window.removeEventListener('hashchange',change)
 },[])
 useEffect(()=>{document.title=[sections[tab]||entry?.title,siteTitle,release].filter(Boolean).join(' · ')},[entry,tab])
 const issues=g.issues.length+g.removed.length
 function go(q){
  select(q.id);list(false)
  if(hashId()!==q.id)history.pushState(history.state,'','#'+encodeURIComponent(q.id))
  window.scrollTo(0,0)
 }
 return <>
  <header className="mast"><div className="wrap">
    <div className="brand"><img src={assets+'seal.svg'} alt=""/><div><b>{siteTitle}</b>
     <div className="releaseLine"><span>{release}</span>
      <a href={discord} target="_blank" rel="noopener noreferrer" title="Zgłoś błąd na Discordzie">Zgłoś błąd <i aria-hidden="true">↗</i></a>
     </div>
    </div></div>
    <button className="choose" onClick={()=>open(true)}><span>{name} · {cfg.ids.length}</span> Wybierz mody <b>⌄</b></button>
  </div></header>
  <main className="wrap">
   <div className="ribbon">
    <nav id="guideNav" className={'guideNav'+(expanded?' expanded':'')} aria-label="Działy solucji">
     <a href="#" aria-current={!tab?'page':undefined} onClick={()=>{reset();list(true);expand(false)}}>Zadania</a>
     {Object.entries(sections).map(([key,title])=><a key={key} href={'#'+key} className={Object.hasOwn(atlasSections,key)?'atlasTab':''}
      onClick={()=>expand(false)} aria-current={tab===key?'page':undefined}>
       {key==='mapa'&&<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17"/></svg>}
       {title}</a>)}
    </nav>
    <div className="filterSlot" ref={setFilterHost}/>
    <div className="setSummary">
     <span><b>{g.all.length}</b> zadań</span><span><b>{changed}</b> ze zmianami w zadaniach lub rozmowach</span>
     <span>{cfg.alt?'Balans alternatywny':'Balans standardowy'}</span>
     <button className="moreTabs" aria-controls="guideNav" aria-expanded={expanded} onClick={()=>expand(!expanded)}>{expanded?'Mniej działów ▴':'Więcej działów ▾'}</button>
     <button onClick={()=>document.getElementById('audit').open=!document.getElementById('audit').open}>Analiza zestawu {issues?'· '+issues+' uwag':'↘'}</button>
    </div>
   </div>
   <details id="audit"><summary>Zakres i zgodność danych</summary>
    <p>Baza z czystej instalacji Gothic 3. Analiza obejmuje Quests, Infos, nazwy, tytuły i kwestie dialogowe oraz powiązane szablony i pozycje w świecie. Filtr „Zmienione” obejmuje skrypty zadań i dialogów. Filtr moda uwzględnia też teksty i obiekty. Liczby zawierają wpisy techniczne.</p>
    <p>Nie uruchamiamy skryptów DLL, nie interpretujemy skompilowanych BIN, losowania łupu, zmian rutyn ani dodatkowych plików konfiguracji presetu poza listą modów. Rzeczywista dostępność postaci i przedmiotu może się różnić.</p>
    {g.world.unread.length>0&&<details><summary>Niepełny odczyt świata lub szablonów · {g.world.unread.length}</summary>{g.world.unread.map(path=><small key={path}>{path}</small>)}</details>}
    <p>Poradnik obejmuje {data.mods.length} paczek. Wybór modów i balansu aktualizuje wszystkie działy solucji. W razie wątpliwości sprawdź wpis w dzienniku gry.</p>
    {g.issues.map((v,i)=><div key={i}>{v}</div>)}
    {g.removed.map(([key,rows])=><p key={key}>Brak ID · {key} · {rows.filter(c=>c.kind==='q').map(c=>c.mod.title+' → '+(c.value?.Name||'usunięto')).join(' / ')}</p>)}
   </details>
   <FilterSlot.Provider value={{host:filterHost,section:sections[tab]||'Zadania'}}>
   {tab==='mapa'?<WorldMap key={id+JSON.stringify(cfg)} g={g} target={selected} assets={assets}/>:
    tab==='reputacja'?<Reputation key={JSON.stringify(cfg)} g={g}/>:tab?<Directory key={tab} tab={tab} selected={selected} g={directory}/>:<>
    <QuickFilters label="Kraina" options={regions} value={region} change={filter}/>
    <div className={'workspace '+(mobile?'listMode':'readMode')}>
     <div className="libControls questControls">
      <div className="libTitle"><h2>Zadania</h2><small role="status">Znaleziono · {shown.length+removed.length}</small><button onClick={reset}>Wyczyść</button></div>
      <label>Wyszukaj w tytule
       <input type="search" placeholder="Fragment tytułu zadania…" autoComplete="off" value={titleQuery}
        onChange={e=>setTitleQuery(e.target.value)}/>
      </label>
      <label>Wyszukiwanie szczegółowe
       <input type="search" placeholder="Postać, miejsce, przedmiot, dialog, ID…" autoComplete="off" value={detailQuery}
        onChange={e=>setDetailQuery(e.target.value)}/>
      </label>
      <button className="toggleFilters" aria-expanded={filtersOpen} aria-controls="questFilters" onClick={()=>toggleFilters(!filtersOpen)}>
       {filtersOpen?'Ukryj filtry':'Pokaż filtry'}{(region||mod||status)&&' · '+[region,mod,status].filter(Boolean).length}
      </button>
      <div id="questFilters" className={filtersOpen?'filters expanded':'filters'}>
      <div className="two"><select aria-label="Region" value={region} onChange={e=>filter(e.target.value)}><option value="">Wszystkie krainy</option>{regions.map(r=><option key={r}>{r}</option>)}</select>
       <select aria-label="Stan" value={status} onChange={e=>show(e.target.value)}><option value="">Wszystkie</option>{states.map(([key,title])=><option key={key} value={key}>{title}</option>)}</select></div>
      <select aria-label="Wpływ moda" value={mod} onChange={e=>focus(e.target.value)}><option value="">Wpływ dowolnego moda</option>
       {g.order.filter(m=>counts.has(m.id)||m.id===mod).map(m=><option key={m.id} value={m.id}>{m.title} ({counts.get(m.id)||0})</option>)}</select>
      </div>
     </div>
    <aside className="library">
     <div className="scrollList" ref={results}>
      {shown.slice(0,limit).map(q=><button key={q.id} aria-current={q===entry?'page':undefined} onClick={()=>go(q)}>
       <small>{q.place} {q.mods.size>0?' · '+q.mods.size+' mod.':''}</small>
       <b>{q.title}</b>{q.variant&&<small className="variant">{q.variant}</small>}{q.noTitle&&<small>Tytuł zastępczy</small>}</button>)}
      {shown.length>limit&&<button onClick={()=>more(limit+100)}>Pokaż więcej ↓</button>}
      {removed.map(row=><button key={row.key} onClick={()=>{reset();go({id:row.key})}}>
       <small>Brak w tym zestawie</small><b>{row.title||'Wcześniejsze zadanie'}</b></button>)}
      {!shown.length&&!removed.length&&<p>Brak wyników dla tych filtrów.</p>}
     </div>
    </aside>
    <div className="contentArea">
     <button className="back secondary" onClick={()=>{
      list(true)
      requestAnimationFrame(()=>results.current?.querySelector('[aria-current]')?.scrollIntoView({block:'center'}))
     }}>← Lista zadań</button>
     {missing?<div className="empty">
       <h2>{previous.title||'Nie znaleziono zadania'}</h2>
       <p>W tym zestawie nie ma osobnego wpisu dla tego zadania. Sprawdź dziennik lub wybierz inny zestaw modów.</p>
       {previous.link&&<p><a href={'#'+encodeURIComponent(previous.link)}>Zobacz aktualną wersję zadania</a></p>}
       <button className="secondary" onClick={()=>open(true)}>Wybierz mody</button>
       <details className="technical"><summary>Dane techniczne dla modderów</summary>
        {id} · {previous.previous?.mod.title} · {previous.previous?.value?.Name||'brak aktywnego ID'}
        <small>{previous.previous?.path}</small>
       </details>
      </div>:entry?<Walkthrough key={entry.id} entry={entry} g={g} onMods={showMods}/>:
      <div className="empty"><h2>Brak pasujących zadań</h2><p>{searching?'Skróć zapytanie lub wyczyść jedno z pól. Zadanie musi pasować do obu pól i wybranych filtrów.':'Zmień region lub filtr wpływu moda.'}</p><button className="secondary" onClick={reset}>Wyczyść filtry</button></div>}
    </div>
   </div></>}
   </FilterSlot.Provider>
  </main>
  {modal&&<Config data={data} current={cfg} close={()=>open(false)} apply={(v,selectMod)=>{
   save({...cfg,...v});open(false);reset()
   if(selectMod){focus(selectMod);select('');list(true);history.replaceState(history.state,'',location.pathname)}
  }}/>}
 </>
}

export default function Home({assetPath='/',onQuestView}){
 const assets=useBaseUrl(assetPath)
 const url=assets+'quests.gz'
 const report=assets+'analysis.json'
 const [data,setData]=useState(null)
 const [error,setError]=useState(false)
 useEffect(()=>{
  const controller=new AbortController()
  async function load(path){
   const response=await fetch(path,{cache:'no-store',signal:controller.signal})
   if(!response.ok)throw Error()
   return response
  }
  const auditRequest=load(report).then(r=>r.json())
  const packRequest=load(url).then(async response=>{
   const bytes=new Uint8Array(await response.arrayBuffer())
   const body=bytes[0]===31?new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))):new Response(bytes)
   const hash=bytes[0]===31&&window.crypto?.subtle?crypto.subtle.digest('SHA-256',bytes):null
   return Promise.all([body.json(),hash])
  })
  Promise.all([packRequest,auditRequest]).then(([[pack,hash],audit])=>{
   if(hash&&Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('')!==audit.index)throw Error()
   if(!controller.signal.aborted)setData({...pack,audit})
  }).catch(()=>{if(!controller.signal.aborted)setError(true)})
  return ()=>controller.abort()
 },[url,report])
 return <Layout title={siteTitle+' · '+releaseName(data?.version)} noFooter>
  <div className="chronicles" style={{'--ridge':`url("${assets}ridge.svg")`}}>{data?<Library data={data} assets={assets} onQuestView={onQuestView}/>:<div className="empty"><h1>{siteTitle}</h1>
   <p>{error?'Nie udało się wczytać zadań. Odśwież stronę i spróbuj ponownie.':'Wczytywanie zadań i modów…'}</p></div>}</div>
 </Layout>
}
