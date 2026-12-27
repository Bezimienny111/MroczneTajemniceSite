import React,{useEffect,useMemo,useState} from 'react'
import {Compare,QuickFilters,Uses} from './Extras.jsx'
import {choices,facets,gearOptions} from './extras.mjs'
import {AtlasCard,AtlasFilters,ArmorFilters,Price} from './Atlas.jsx'
import {armorOrder,armorStat,atlasRows,atlasSections,fitsArmor,protection,regionOf} from './atlas.mjs'
import {attributes,lower,norm,system} from './guide.mjs'
import {automaticSources,dialogSources,fitsWeapon,recipeVersion,sourceNotes,weaponOrder} from './catalog.mjs'

export const sections={reputacja:'Reputacja',handlarze:'Handlarze',nauczyciele:'Nauczyciele',przepisy:'Przepisy',przedmioty:'Przedmioty',...atlasSections,mapa:'Mapa'}
const href=(tab,id)=>'#'+tab+'/'+encodeURIComponent(id)

function PeopleLinks({tab,rows}){
 const links=list=>list.map(({name,id,place},n)=><React.Fragment key={id}>{n>0?' · ':''}
  <a href={href(tab,id)}>{name}{place?' ('+place+')':''}</a>
 </React.Fragment>)
 if(rows.length<=4)return links(rows)
 return <>{links(rows.slice(0,3))}<details className="morePeople"><summary>Pozostałe postacie ({rows.length-3})</summary>
  {links(rows.slice(3))}</details></>
}

export function Tutors({g,skill}){
 const rows=g.teachers.filter(t=>t.items.includes(skill))
 return rows.length?<div className="hint">Nauczyciele · <PeopleLinks tab="nauczyciele" rows={rows}/></div>:null
}

export function Nearby({g,id,place,coords}){
 const spots=g.nearby(id,place,coords)
 const landmark=({place,name,distance})=><span className="landmark" key={place}>{place} — {name} (ok. {Math.max(1,distance)} m) </span>
 return spots.length?<div className="hint">Punkty orientacyjne · {spots.slice(0,4).map(landmark)}
  {spots.length>4&&<details><summary>Pozostałe okolice ({spots.length-4})</summary>{spots.slice(4).map(landmark)}</details>}
 </div>:null
}

export function Positions({points}){
 return <div className="positions">{points.map((p,n)=><a key={n} href={'#mapa/'+p.join(',')}><code>{p.join(' / ')}</code> Pokaż na mapie ↗</a>)}</div>
}

function Coordinates({points}){
 const [open,setOpen]=useState(false)
 return points.length?<details onToggle={e=>setOpen(e.currentTarget.open)}><summary>Współrzędne XYZ w cm · {points.length}</summary>
  {open&&<Positions points={points}/>}
 </details>:null
}

function OtherSources({g,id,only=false}){
 const current=new Set(only?[]:sourceNotes(g,id))
 const notes=(g.library.notes[id]||[]).filter(([text])=>!current.has(text))
 const local=new Set(only?[]:g.points(id).map(p=>p.join()))
 const points=[]
 for(const [coords,example] of g.library.positions[id]||[]){
  const extra=coords.filter(p=>!local.has(p.join()))
  if(extra.length)points.push([extra,example])
  for(const p of extra)local.add(p.join())
 }
 if(!notes.length&&!points.length)return only?<p className="hint">W plikach gry i modów jest opis tego wariantu, ale nie udało się potwierdzić, jak go zdobyć.</p>:null
 const examples=new Map()
 for(const [text,example] of notes){
  if(!examples.has(example))examples.set(example,[])
  examples.get(example).push(text)
 }
 return <details className="otherSources" open={only}>
  <summary>{only?'Wskazówki z innych konfiguracji':'Dodatkowe źródła w innych konfiguracjach'}</summary>
  <p>Przy każdej wskazówce podano przykładowy zestaw. Dostępność w twojej grze może się różnić.</p>
  {Array.from(examples,([name,lines])=><div key={name}><b>{name}</b>
   <ul>{lines.map(line=><li key={line}>{line}</li>)}</ul></div>)}
  {points.map(([coords,name])=><div key={name}><b>{name}</b><Coordinates points={coords}/></div>)}
 </details>
}

function ScriptHints({g,id,rows}){
 if(!rows?.size)return null
 const hints=Array.from(rows,([name,positions])=>{
  const coords=Array.from(new Map(positions.map(p=>[p.join(),p])).values())
  return <div key={name} className="objective">{name}
   <Nearby g={g} id={id} coords={coords}/><Coordinates points={coords}/>
  </div>
 })
 return <>
  {hints.slice(0,2)}
  {hints.length>2&&<details><summary>Pozostałe wskazówki ({hints.length-2})</summary>{hints.slice(2)}</details>}
  <p className="hint">Dostępność zależy od przebiegu gry. Przy postaciach podano miejsce pojawienia się. Nie każdy element wyposażenia można zabrać.</p>
 </>
}

function Loot({g,id,rows,place}){
 const [open,setOpen]=useState(false)
 const series=rows.some(([label])=>label.startsWith('Seria skrzyń'))
 const label=series?'Skrzynie z tej samej serii':'Możliwe miejsca i postacie'
 return <div className="loot">
  {series&&<p>Skrzynie z tej serii mają wspólną pulę przedmiotów. Nie ma gwarancji, że znajdziesz ten przedmiot w konkretnej skrzyni.</p>}
  {!series&&<p>Wyposażenie i łup mogą być losowane. Nie każdy przedmiot można odebrać postaci lub od niej kupić.</p>}
  <details onToggle={e=>setOpen(e.currentTarget.open)}>
   <summary>{label} ({rows.length})</summary>
   {open&&rows.map(([name,coords])=><div key={name}>
    <b>{name}</b>
    {!!coords.length&&<><Nearby g={g} id={id} place={place} coords={coords}/><Coordinates points={coords}/></>}
   </div>)}
  </details>
  {!open&&<div>{rows.slice(0,3).map(([name])=>name).join(' • ')}{rows.length>3?' …':''}
   <Nearby g={g} id={id} place={place} coords={rows.slice(0,3).flatMap(([,coords])=>coords)}/>
  </div>}
 </div>
}

export function Sources({g,id,place,quest=false,compare=false}){
 const sales=g.sellers(id),possible=g.sellers(id,'extra')
 const recipes=g.products.get(id)||[]
 const scripts=g.scripts.get(id)
 const points=g.points(id)
 const chests=g.chests.get(id)||[]
 const contacts=quest?[]:dialogSources(g,id)
 const automatic=automaticSources(g,id)
 const loot=Array.from(g.loot.get(id)||[],([label,coords])=>
  [label,Array.from(new Map(coords.map(p=>[p.join(),p])).values())])
 const carriers=Array.from(g.carriers.get(id)||[])
 if(!sales.length&&!possible.length&&!recipes.length&&!points.length&&!chests.length&&!contacts.length&&!carriers.length&&!automatic.length&&!loot.length&&!scripts){
  if(quest)return null
  const clues=Array.from(g.clues.get(id)?.keys()||[])
  if(!clues.length)return <OtherSources g={g} id={id} only/>
  return <div className="sources">
   <p className="hint">To wskazówka z plików gry. Nie potwierdzono, że ten wariant jest dostępny podczas rozgrywki.</p>
   <ul>{clues.map(text=><li key={text}>{text}</li>)}</ul>
   {compare&&<OtherSources g={g} id={id}/>}
  </div>
 }
 return <div className="sources">
  {automatic.map(note=><p key={note}>{note}</p>)}
  {sales.length>0&&<div>Możliwy zakup · <PeopleLinks tab="handlarze" rows={sales}/></div>}
  {possible.length>0&&<details open={!sales.length&&!recipes.length&&!points.length&&!scripts&&!loot.length}><summary>Możliwe oferty z szablonów ({possible.length})</summary>
   <p>Te towary występują w szablonach postaci. Nie potwierdzono ich w wyposażeniu handlarzy w świecie gry.</p>
   <PeopleLinks tab="handlarze" rows={possible}/></details>}
  {recipes.map(r=><div key={r.id}>Możesz wytworzyć · <a href={href('przepisy',r.id)}>{r.name}{r.variant&&' · '+r.variant}</a></div>)}
  {contacts.map(({cue,cost,owners},n)=><div key={n}>U postaci · {Array.from(owners).join(' · ')}
   {cost>0&&<b> · {cost} szt. złota</b>}{cue&&<q>{cue}</q>}</div>)}
  {carriers.map(k=><div key={k}>Możliwe źródło ze skryptu · <b>{g.label(k)}</b>
   {g.people.get(k)?.place&&' — '+g.people.get(k).place}
   <Nearby g={g} id={k} place={place}/><Coordinates points={g.points(k)}/>
  </div>)}
  {chests.map(({name,coords},n)=><div key={n}>Sprawdź · {name}
   <Nearby g={g} id={id} coords={[coords]}/><Coordinates points={[coords]}/></div>)}
  {points.length>0&&<><Nearby g={g} id={id} place={place}/><Coordinates points={points}/></>}
  {loot.length>0&&<Loot g={g} id={id} rows={loot} place={place}/>}
  <ScriptHints g={g} id={id} rows={scripts}/>
  {compare&&<OtherSources g={g} id={id}/>}
 </div>
}

function OtherReference({g,reference}){
 const options=g.library.references?.[reference]
 return options?.map(([name,example])=><small key={name}>W innym zestawie ten sam identyfikator oznacza „{name}” ({example}). Sprawdź dostępność w grze.</small>)
}
function Ingredient({part:{name,count,id,reference},g,outside}){
 const [open,setOpen]=useState(false)
 if(!id)return <div className="alertNote">{count} × składnik spoza zestawu lub bez nazwy<OtherReference g={g} reference={reference}/></div>
 return <details className="objective ingredient" onToggle={e=>setOpen(e.currentTarget.open)}>
  <summary><b>{count} × {name||'Nie ustalono nazwy składnika'}</b> <span>Gdzie zdobyć</span></summary>
  {open&&(outside?<OtherSources g={g} id={id} only/>:<>
   {g.items.has(id)&&<a href={href('przedmioty',id)}>Zobacz przedmiot</a>}
   <Sources g={g} id={id} compare/></>)}
 </details>
}

const statName=key=>attributes[key]||'Inna cecha'
const skillName=name=>name==='???'?'Nieustalona umiejętność':name
const damageTypes=['','Obuchowe','Sieczne','Pociski','Ogień','Lód','Błyskawice']
function ItemStats({row}){
 const stats=[]
 if(row.damage!=null)stats.push(['Obrażenia',row.damage,damageTypes[row.damageType]])
 for(const [tag,value] of row.needs)stats.push([statName(tag),'min. '+value])
 for(const [tag,value,op] of row.bonus||[])stats.push([op===1&&['HP','MP','SP'].includes(tag)?'Maksimum':'Efekt',
  (value>0?'+':'')+value+(op===2?'%':''),statName(tag)])
 if(row.gold!=null)stats.push(['Wartość',row.gold,'szt. złota'])
 return <>
  <div className="itemStats">{stats.map(([label,value,unit],k)=><div key={k}><small>{label}</small>
   <strong>{value}</strong> {unit}</div>)}</div>
  {row.skills.length>0&&<p>Wymagane umiejętności · {row.skills.map(skillName).join(', ')}</p>}
  {row.grants.length>0&&<p>Premie do umiejętności · {row.grants.join(', ')}</p>}
 </>
}

function Item({row,g}){
 const variants=Array.from(g.items.values()).filter(r=>r.id!==row.id&&r.category===row.category&&r.name===row.name)
 return <>
  <div className="crumb">{[row.category,row.type].filter(Boolean).join(' · ')}</div>
  <h1>{row.name}</h1>
  <ItemStats row={row}/>
  {row.id.startsWith('it_teleport_')&&<a href={href('teleporty',row.id)}>Sprawdź cel teleportacji →</a>}
  <Compare row={row} g={g}/>
  <p className="hint">Pochodzenie · {row.source}{row.changed&&' · Zmiana statystyk · '+row.changed}</p>
  {row.skills.map(skill=><Tutors key={skill} skill={skill} g={g}/>)}
  <section><h2>Gdzie zdobyć</h2><Sources g={g} id={row.id} compare/></section>
  <Uses row={row} g={g}/>
  {variants.length>0&&<section><h2>{row.type?'Inne bronie':'Inne przedmioty'} o tej samej nazwie</h2>
   <p className="hint">Porównaj parametry z opisem w grze. Każda wersja ma osobne źródła.</p>
   {variants.map(v=><div key={v.id}><a href={href('przedmioty',v.id)}>
    {v.name}{v.damage!=null&&' · '+v.damage+' obr.'} · {v.source}{v.needs.map(([tag,n])=>' · '+statName(tag)+' min. '+n).join('')}
   </a></div>)}
  </section>}
  <p className="footnote">Parametry jednej sztuki przed ulepszeniami. Cena w handlu może odbiegać od wartości przedmiotu.</p>
 </>
}

function RecipeVersion({r,product,g,outside}){
 return <>
  <div className="objective"><b>Wytworzysz · {r.amount} × {r.result.name||'Nie ustalono nazwy produktu'}</b>
   {r.result.reference&&<OtherReference g={g} reference={r.result.reference}/>}
   {r.skill&&<div>Wymagana umiejętność · {r.skill}{!outside&&<Tutors g={g} skill={r.skill}/>}</div>}
   {r.missingSkill&&<div>Nie ustalono wymaganej umiejętności.</div>}
   {r.stat&&r.level>0&&<div>{r.stat} · {r.level}{!outside&&<Tutors g={g} skill={r.stat}/>}</div>}
   <div>{r.source==='Podstawa gry'?'Przepis z podstawowej gry':'Przepis dodaje mod · '+r.source}</div>
   {r.changed&&<div>Przepis zmienia mod · {r.changed}</div>}
  </div>
  {r.emptySlots>0&&<p className="alertNote">W przepisie podano też ilość bez przypisanego składnika. Poniżej znajdziesz pozycje z przypisanym przedmiotem.</p>}
  {product&&<section><h2>Statystyki produktu · 1 szt.</h2><ItemStats row={product}/>
   {!outside&&<a href={href('przedmioty',product.id)}>Zobacz przedmiot i jego źródła →</a>}</section>}
  <section><h2>Składniki</h2>
   {r.parts.map((part,i)=><Ingredient key={i} part={part} g={g} outside={outside}/>)}
   {!r.parts.length&&<p>Brak potwierdzonej listy składników.</p>}
  </section>
 </>
}

function Recipe({row:r,g}){
 const versions=g.library.versions[r.id]||[]
 const current=r.outside?versions[0][0]:recipeVersion(g,r)
 const others=versions.filter(([v])=>JSON.stringify(v)!==JSON.stringify(current))
 return <>
  <div className="crumb">Przepisy · {r.category}</div>
  <h1>{r.name}</h1>
  {r.variant&&<p className="variant">{r.variant}</p>}
  {r.outside&&<p className="alertNote">Poza wybranym zestawem. Pokazano przykład · {versions[0][1]}.</p>}
  <RecipeVersion r={r} g={g} product={current.product} outside={r.outside}/>
  <section><h2>Gdzie zdobyć przepis</h2>
   {r.outside?<OtherSources g={g} id={r.id} only/>:<Sources g={g} id={r.id} compare/>}
  </section>
  {!!others.length&&<section><h2>Inne wersje przepisu lub produktu</h2>
   {others.map(([v,example],i)=><details className="objective" key={i}><summary>{example} · {v.recipe.name}</summary>
    <RecipeVersion r={v.recipe} g={g} product={v.product} outside/></details>)}</section>}
  <p className="footnote">Porównanie obejmuje czystą grę, gotowe zestawy i paczki z zależnościami w obu balansach. Przy powtarzających się danych pokazano jeden przykład. Oferty mogą się zmieniać.</p>
 </>
}

function Lessons({list,match,g,owner}){
 const categories=Array.from(new Set(list.map(s=>s.category))).sort((a,b)=>a.localeCompare(b,'pl'))
 return <div className="lessonGroups">{categories.map(category=><div key={category}>
  <h3>{category}</h3>
  {list.filter(s=>s.category===category).map(s=><div key={s.id} className={match(s)?'lesson selectedLesson':'lesson'}>
   {/^(perk_|spl_)/.test(s.id)?<a href={href(s.id.startsWith('spl_')?'zaklecia':'umiejetnosci',s.id)}>{s.name}</a>:s.name}
   {s.source&&<small>{s.source}</small>}
   <Price prices={g.prices.get(owner+'/'+lower(s.id))||g.prices.get('*/'+lower(s.id))} alt={g.alt}/>
  </div>)}
 </div>)}</div>
}

function Goods({list,g}){
 const recipes=new Map(g.recipes.map(r=>[r.id,r]))
 const seen=new Map()
 return <ul className="goods">{list.map(({id,name},index)=>{
  const recipe=recipes.get(id)
  const number=(seen.get(name)||0)+1
  seen.set(name,number)
  const duplicate=number>1||list[index+1]?.name===name
  const text=recipe&&!name.startsWith('Przepis · ')?'Przepis · '+name:name
  return <li key={id}><a href={href(recipe?'przepisy':'przedmioty',id)}>
   {text}{duplicate&&<small> · {recipe?.variant||'Wariant '+number}</small>}
  </a></li>
 })}</ul>
}

function Service({row,g,trade,match}){
 const tips=new Set()
 for(const i of row.access){
  const q=g.quests.get(lower(i.Quest))?.quest
  const when=({'7':'W trakcie','8':'Po wykonaniu celu','10':'Po ukończeniu'})[i.ConditionType]
  const cue=i.InfoType==='3'&&g.cue(i)
  const owner=!system(i)&&lower(i.Owner)!==row.id&&g.label(i.Owner)
  const cost=Number(i.GoldCost)>0&&'Przygotuj '+i.GoldCost+' szt. złota.'
  const line=[q&&when&&when+' zadania „'+q.title.replace(/\.$/,'')+'”.',owner&&'Rozmówca · '+owner+'.',cue&&'Wybierz „'+cue+'”',cost].filter(Boolean).join(' ')
  if(line)tips.add(line)
 }
 const pts=g.points(row.id)
 return <>
  <div className="crumb">{row.shrine?'Chram · Nauka zaklęć':(trade?'Handlarz':'Nauczyciel')+' · '+(row.place||'Nie ustalono okolicy')}</div>
  <h1>{row.name}</h1>
  {!row.shrine&&<a href={href('postacie',row.id)}>Karta postaci →</a>}
  <Nearby g={g} id={row.id} place={row.place}/><Coordinates points={pts}/>
  <ScriptHints g={g} id={row.id} rows={g.conditional.get(row.id)}/>
  {row.shrine?<p>Skorzystaj z chramu i wybierz zaklęcie lub cechę. Wartość w menu gry może różnić się od zapisanej w danych nauki.</p>:<section><h2>{trade?'Jak rozpocząć handel':'Jak odblokować naukę'}</h2>
   {row.enabled&&<p>{trade?'Spróbuj od razu zapytać o handel.':'Zapytaj o naukę już przy pierwszej rozmowie.'}</p>}
   {tips.size>1&&<p>W zależności od etapu gry możesz trafić na jedną z tych rozmów.</p>}
   {Array.from(tips,t=><div key={t} className="dialogue">{t}</div>)}
   {!tips.size&&!row.enabled&&<p>Sprawdź dostępne opcje rozmowy. Nie ustalono dokładnego warunku odblokowania.</p>}
  </section>}
  <section><h2>{trade?'Możliwy asortyment':row.shrine?'Zaklęcia i cechy w chramie':'Czego uczy'}</h2>
   {trade&&<p>Oferta może zależeć od losowania i postępów w grze.</p>}
   {!trade&&<><p className="hint">Ceny dotyczą pojedynczych lekcji. Cenę ogólną odczytano ze wspólnego menu nauki. Kwota u tej postaci może się różnić. Brak podanej kwoty nie oznacza bezpłatnej nauki.</p>
    <Lessons list={row.lessons} match={match} g={g} owner={row.id}/></>}
   {trade&&!!row.items.length&&<Goods list={row.items} g={g}/>}
   {!!row.extra?.length&&<details className="extraGoods"><summary>Dodatkowe towary wymienione tylko w szablonie postaci</summary>
    <Goods list={row.extra} g={g}/></details>}
   {!row.items.length&&!row.extra?.length&&<p>Nie potwierdzono szczegółów oferty w tym zestawie.</p>}
  </section>
 </>
}

const alpha=(a,b)=>a.localeCompare(b,'pl')
const weaponSorts={name:'Nazwa od A do Z','-name':'Nazwa od Z do A','-damage':'Najwyższe obrażenia',
 damage:'Najniższe obrażenia',requirement:'Najniższe wymagania','-requirement':'Najwyższe wymagania',gold:'Najniższa wartość'}

function WeaponSort({value,onChange}){
 const sort=value.sort||'name'
 return <div className="weaponSort" role="group" aria-label="Kolejność wyników">
  {Object.entries({name:'Nazwa',damage:'Obrażenia',requirement:'Wymagania'}).map(([field,label])=>{
   const active=sort===field||sort==='-'+field
   const descending=sort==='-'+field
   const next=(active?!descending:field==='damage')?'-'+field:field
   const hint=field==='requirement'?(attributes[value.attribute]||'Najwyższy z wymaganych poziomów cech'):label
   return <button key={field} type="button" aria-pressed={active} title={hint+' · '+weaponSorts[next]}
    aria-label={active?weaponSorts[sort]:label} onClick={()=>onChange({...value,sort:next})}>
    {label}<span aria-hidden="true">{active?(descending?'↓':'↑'):'↕'}</span>
   </button>
  })}
 </div>
}

function WeaponFilters({rows,heroTags,value,onChange}){
 const {types,tags,skills,noSkill,noAttribute}=gearOptions(rows,value,fitsWeapon)
 skills.sort((a,b)=>alpha(skillName(a),skillName(b)))
 const change=key=>e=>onChange({...value,[key]:e.target.value})
 const number=(key,label)=><label key={key}>{label}<input type="number" min="0" placeholder="—" value={value[key]||''} onChange={change(key)}/></label>
 return <div className="weaponFilters">
  <select aria-label="Rodzaj broni" value={value.type||''} onChange={change('type')}>
   <option value="">Wszystkie rodzaje broni</option>
   {types.map(type=><option key={type}>{type}</option>)}
  </select>
  {number('damage','Min. obrażenia')}
  <div className="requirements">
   <b>Wymagania broni</b>
   <select aria-label="Wymagana umiejętność" value={value.skill||''} onChange={change('skill')}>
    <option value="">Wymagana umiejętność</option>
    {noSkill&&<option value="none">Bez wymaganej umiejętności</option>}
    {skills.map(name=><option key={name} value={name}>{skillName(name)}</option>)}
   </select>
   <select aria-label="Wymagana cecha" value={value.attribute||''} onChange={e=>onChange({...value,attribute:e.target.value,from:'',to:''})}>
    <option value="">Wymagana cecha</option>
    {noAttribute&&<option value="none">Bez wymaganej cechy</option>}
    {tags.map(key=><option key={key} value={key}>{statName(key)}</option>)}
   </select>
   {value.attribute&&value.attribute!=='none'&&<>
    <span>Minimalny poziom wymagany przez broń</span>
    <div className="threshold">{number('from','Od')}{number('to','Do')}</div>
    {value.from&&value.to&&Number(value.from)>Number(value.to)&&<span role="alert">Dolna granica przekracza górną.</span>}
   </>}
  </div>
  <details className="heroStats">
   <summary>Twoje cechy{heroTags.some(key=>value[key])?' · filtr aktywny':''}</summary>
   <p>Wpisz punkty postaci. Ukryjemy broń, która wymaga więcej. Puste pola pomijamy.</p>
   <div className="heroValues">{heroTags.map(key=>number(key,statName(key)))}</div>
  </details>
  <select aria-label="Sortowanie broni" value={value.sort||'name'} onChange={change('sort')}>
   {Object.entries(weaponSorts).map(([key,title])=><option key={key} value={key}>{title}</option>)}
  </select>
 </div>
}

export default function Directory({tab,selected,g}){
 const [query,setQuery]=useState('')
 const [filter,setFilter]=useState('')
 const [scope,setScope]=useState('')
 const [limit,more]=useState(60)
 const [discipline,setDiscipline]=useState('')
 const [skill,setSkill]=useState('')
 const [modsOnly,setModsOnly]=useState(false)
 const [activeOnly,setActiveOnly]=useState(false)
 const [weapon,setWeapon]=useState({})
 const [filtersOpen,toggleFilters]=useState(false)
 const recipes=tab==='przepisy',items=tab==='przedmioty',teachers=tab==='nauczyciele'
 const isWeapon=items&&filter==='Broń'
 const isArmor=items&&['Pancerze','Tarcze','Hełmy'].includes(filter)
 const atlas=Object.hasOwn(atlasSections,tab)
 const rows=useMemo(()=>{
  if(atlas)return atlasRows(g,tab)
  if(items)return Array.from(g.items.values()).sort((a,b)=>alpha(a.name,b.name))
  if(!recipes)return teachers?g.teachers:g.traders
  if(activeOnly)return g.recipes
  const all=new Map(g.recipes.map(r=>[r.id,r]))
  for(const [id,versions] of Object.entries(g.library.versions)){
   const row=all.get(id)||{...versions[0][0].recipe,outside:true}
   const terms=versions.map(([{recipe:v}])=>
    [v.name,v.source,v.changed,v.category,v.result.name,v.skill,...v.parts.map(p=>p.name)].join(' '))
   all.set(id,{...row,search:norm([row.search,...terms].join(' '))})
  }
  return Array.from(all.values())
 },[g,tab,activeOnly])
 const grouped=recipes||items||atlas
 const group=r=>grouped?r.category:r.place
 const byRegion=tab==='postacie'||tab==='handlarze'
 const spells=tab==='zaklecia'
 const scopeOf=r=>byRegion?regionOf(group(r)):r.school
 const quickValue=teachers?discipline:byRegion||spells?scope:filter
 function changeFilter(value){
  setFilter(value)
  if(items&&value!==filter)setWeapon({})
  more(60)
 }
 function changeQuick(value){
  if(teachers){setDiscipline(value);setSkill('')}
  else if(byRegion||spells){
   setScope(value)
   if(byRegion)setFilter('')
  }else changeFilter(value)
  more(60)
  if(selected)location.hash=tab
 }
 const lessonMatches=s=>(!modsOnly||s.source)&&(!discipline||s.category===discipline)&&(!skill||s.id===skill)
 const hasLessonFilter=teachers&&!!(modsOnly||discipline||skill)
 const words=norm(query).split(/\s+/).filter(Boolean)
 const matchesText=r=>words.every(w=>r.search.includes(w))
 const searched=words.length?rows.filter(matchesText):rows
 const activeRecipe=recipes&&g.recipes.some(r=>(!filter||group(r)===filter)&&matchesText(r))
 const available=facets(searched,{
  group:r=>!filter||group(r)===filter,
  scope:r=>!scope||scopeOf(r)===scope,
  lesson:r=>!hasLessonFilter||r.lessons.some(lessonMatches),
  gear:r=>(!isArmor||fitsArmor(r,weapon))&&(!isWeapon||fitsWeapon(r,weapon)),
  stat:r=>!weapon.stat||r.stats.some(([tag])=>tag===weapon.stat),
  role:r=>!weapon.role||r[weapon.role],
  confirmed:r=>!weapon.confirmed||r.confirmed,
  taught:r=>!weapon.taught||r.teachers.length,
  lp:r=>!weapon.lp||r.lp>0&&!r.scroll&&r.lp<=Number(weapon.lp)
 })
 const shown=available()
 const groups=choices(available('group','gear').map(group),filter)
 const lessonRows=teachers?available('lesson').flatMap(r=>r.lessons):[]
 const skillIds=new Set(lessonRows.filter(s=>!modsOnly||s.source).map(s=>s.id))
 const skills=teachers?g.lessons.filter(s=>s.id===skill||skillIds.has(s.id)):[]
 const disciplines=choices(skills.map(s=>s.category),discipline)
 const quickOptions=teachers?disciplines:byRegion||spells?
  choices((byRegion?available('scope','group'):available('scope')).map(scopeOf),scope):groups
 const heroTags=isWeapon||isArmor?choices(rows.filter(r=>group(r)===filter).flatMap(r=>r.needs.map(([tag])=>tag))):[]
 if(isWeapon&&weapon.sort)shown.sort(weaponOrder(weapon))
 if(isArmor&&weapon.sort)shown.sort(armorOrder(weapon))
 const absent=selected&&!rows.some(r=>r.id===selected)
 const offerOnly=items&&absent&&!query&&!filter&&(g.sellers(selected).length||g.sellers(selected,'extra').length)&&g.label(selected)
 const current=offerOnly?null:shown.find(r=>r.id===selected)||shown[0]
 const title=sections[tab]
 const caption=atlas?'Szukaj w dziale „'+title+'”':recipes?'Przepis, produkt, składnik lub mod':items?'Nazwa, umiejętność lub mod':teachers?'Nauczyciel, umiejętność lub mod':'Handlarz, miejscowość lub towar'
 function reset(){setQuery('');setFilter('');setScope('');setDiscipline('');setSkill('');setModsOnly(false);setActiveOnly(false);setWeapon({});more(60)}
 useEffect(()=>{reset()},[g])
 // A recipe linked from an ingredient may be outside the current filter.
 useEffect(()=>{if(selected&&current?.id!==selected)reset()},[selected])
 return <>
 <QuickFilters label={spells?'Szkoła magii':teachers||tab==='umiejetnosci'?'Dziedzina':byRegion||tab==='miejscowosci'||tab==='teleporty'?'Kraina':'Kategoria'}
  options={quickOptions} value={quickValue} change={changeQuick}/>
 <div className={'workspace directory '+(selected?'readMode':'listMode')}>
   <div className={'libControls '+tab}>
    <div className="libTitle"><h2>{title}</h2>
     <small role="status">Znaleziono · {shown.length}{recipes&&!activeOnly&&' · w zestawie '+shown.filter(r=>!r.outside).length}</small>
     <button onClick={reset}>Wyczyść</button>
    </div>
    <input type="search" aria-label={caption} placeholder={caption+'…'} autoComplete="off" value={query} onChange={e=>{setQuery(e.target.value);more(60)}}/>
    <button className="toggleFilters" aria-expanded={filtersOpen} aria-controls="directoryFilters" onClick={()=>toggleFilters(!filtersOpen)}>
     {filtersOpen?'Ukryj filtry':'Pokaż filtry'}{(filter||scope||skill||modsOnly||activeOnly||discipline||Object.values(weapon).some(Boolean))&&' · aktywne'}
    </button>
    <div id="directoryFilters" className={filtersOpen?'filters expanded':'filters'}>
    {teachers&&<>
     <label className="switch"><input type="checkbox" checked={modsOnly} disabled={!modsOnly&&!lessonRows.some(s=>s.source&&lessonMatches(s))} onChange={e=>{setModsOnly(e.target.checked);more(60)}}/>Tylko umiejętności z modów</label>
     <select aria-label="Dziedzina nauki" value={discipline} onChange={e=>{setDiscipline(e.target.value);setSkill('')}}>
      <option value="">Wszystkie dziedziny</option>
      {disciplines.map(k=><option key={k}>{k}</option>)}
     </select>
     <select aria-label="Umiejętność" value={skill} onChange={e=>setSkill(e.target.value)}>
      <option value="">Wszystkie umiejętności</option>
      {disciplines.filter(k=>!discipline||k===discipline).map(k=><optgroup key={k} label={k}>
       {skills.filter(s=>s.category===k).map(s=><option value={s.id} key={s.id}>{s.name}</option>)}
      </optgroup>)}
     </select>
    </>}
    {recipes&&<label className="switch"><input type="checkbox" checked={activeOnly} disabled={!activeOnly&&!activeRecipe} onChange={e=>{setActiveOnly(e.target.checked);more(60)}}/>Tylko przepisy z mojego zestawu</label>}
    {atlas?<AtlasFilters tab={tab} available={available} groups={groups} filter={filter} change={changeFilter} value={weapon} update={setWeapon}/>:
    <select aria-label={recipes?'Kategoria przepisu':items?'Kategoria przedmiotu':'Miejscowość'} value={filter} onChange={e=>changeFilter(e.target.value)}>
     <option value="">{grouped?'Wszystkie kategorie':'Wszystkie miejscowości'}</option>
     {groups.map(v=><option key={v}>{v}</option>)}
    </select>}
    {isWeapon&&<WeaponFilters rows={available('gear')} heroTags={heroTags} value={weapon} onChange={setWeapon}/>}
    {isArmor&&<ArmorFilters rows={available('gear')} heroTags={heroTags} value={weapon} update={setWeapon}/>}
    </div>
   </div>
  <aside className="library">
   {isWeapon&&<WeaponSort value={weapon} onChange={setWeapon}/>}
   <div className="scrollList" key={JSON.stringify([scope,filter,query,weapon,skill,discipline,modsOnly,activeOnly])}>
    {shown.slice(0,limit).map(r=><button key={r.id} aria-current={r===current?'page':undefined} onClick={()=>{location.hash=href(tab,r.id)}}>
     <small>{group(r)}{recipes?' · '+r.source:r.type?' · '+r.type:''}</small><b>{r.name}</b>
     {r.outside&&<small className="variant">Poza zestawem</small>}
     {recipes&&r.id.endsWith('_forged')&&<small>Wariant po wytworzeniu</small>}
     {r.damage!=null&&<small className="variant">{r.damage} obr.{r.needs.map(([tag,v])=>' · '+statName(tag)+' min. '+v).join('')}</small>}
     {r.type&&r.skills.length>0&&<small>{r.skills.map(skillName).join(' · ')}</small>}
     {isArmor&&<small>{protection.filter(k=>armorStat(r,k)).map(k=>statName(k).replace('Ochrona przed ','')+' '+armorStat(r,k)).join(' · ')}</small>}
     {hasLessonFilter&&<small className="variant">{r.lessons.filter(lessonMatches).map(s=>s.name).join(' · ')}</small>}
     {r.variant?<small>{r.variant}</small>:recipes&&r.result.name!==r.name&&<small>{r.result.name}</small>}</button>)}
    {shown.length>limit&&<button onClick={()=>more(limit+60)}>Pokaż więcej ↓</button>}
    {!shown.length&&<p>Brak wyników. Zmień filtr lub wyszukiwaną frazę.</p>}
   </div>
  </aside>
  <div className="contentArea">
   <a className="back secondary" href={'#'+tab}>← {title}</a>
   {offerOnly?<article key={selected} className="walk">
    <div className="crumb">Przedmioty · Oferta handlarza</div>
    <h1>{offerOnly}</h1>
    <p className="hint">W tym zestawie znamy ofertę handlarza, ale brakuje statystyk tej wersji przedmiotu.</p>
    <h2>Gdzie zdobyć</h2><Sources g={g} id={selected}/>
   </article>:absent&&!query&&!filter?<div className="empty"><h2>Brak wpisu w wybranym zestawie</h2><a href={'#'+tab}>Wróć do listy</a></div>:current?<article key={current.id} className="walk">
    {atlas?<AtlasCard row={current} g={g} tab={tab}
     location={<><Nearby g={g} id={current.id} place={current.category}/><Coordinates points={g.points(current.id)}/>
      <ScriptHints g={g} id={current.id} rows={g.conditional.get(current.id)}/>
      <ScriptHints g={g} id={current.id} rows={g.appearances.get(current.id)}/></>}
     sources={<Sources g={g} id={current.id} compare/>}/>:
     recipes?<Recipe row={current} g={g}/>:items?<Item row={current} g={g}/>:
     <Service row={current} g={g} trade={tab==='handlarze'} match={s=>hasLessonFilter&&lessonMatches(s)}/>}
   </article>:<div className="empty"><h2>Brak wyników</h2><button className="secondary" onClick={reset}>Wyczyść filtry</button></div>}
  </div>
 </div>
 </>
}
