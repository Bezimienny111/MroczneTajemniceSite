import React from 'react'
import {attributes,lower} from './guide.mjs'
import {atlasSections,cityId,fitsArmor,protection} from './atlas.mjs'
import {choices,gearOptions} from './extras.mjs'

const href=(tab,id)=>'#'+(tab?tab+'/':'')+encodeURIComponent(id)
const roles={teacher:'Nauczyciele',trader:'Handlarze'}
const typeName={postacie:'Miejscowość',miejscowosci:'Kraina',teleporty:'Kraina',umiejetnosci:'Dziedzina',zaklecia:'Rodzaj zaklęcia',bonusy:'Rodzaj źródła'}
const all={postacie:'Wszystkie miejscowości',miejscowosci:'Wszystkie krainy',teleporty:'Wszystkie krainy',umiejetnosci:'Wszystkie dziedziny',zaklecia:'Wszystkie zaklęcia',bonusy:'Wszystkie źródła'}
export function AtlasFilters({tab,available,groups,filter,change,value,update}){
 const field=key=>e=>update({...value,[key]:e.target.type==='checkbox'?e.target.checked:e.target.value})
 const toggle=(key,label)=><label className="switch"><input type="checkbox" checked={!!value[key]}
  disabled={!value[key]&&!available(key).some(r=>key==='taught'?r.teachers.length:r.confirmed)} onChange={field(key)}/>{label}</label>
 return <>
  <select aria-label={typeName[tab]} value={filter} onChange={e=>change(e.target.value)}>
   <option value="">{all[tab]}</option>
   {groups.map(v=><option key={v}>{v}</option>)}
  </select>
  {tab==='postacie'&&<select aria-label="Rola postaci" value={value.role||''} onChange={field('role')}>
   <option value="">Wszystkie postacie</option>
   {Object.entries(roles).filter(([k])=>value.role===k||available('role').some(r=>r[k])).map(([k,label])=><option value={k} key={k}>{label}</option>)}
  </select>}
  {tab==='bonusy'&&<>
   <select aria-label="Premia do cechy" value={value.stat||''} onChange={field('stat')}>
    <option value="">Wszystkie cechy</option>
    {choices(available('stat').flatMap(r=>r.stats.map(([tag])=>tag)),value.stat).map(tag=><option value={tag} key={tag}>{attributes[tag]}</option>)}
   </select>
   {toggle('confirmed','Trwałość podana w opisie')}
  </>}
  {(tab==='zaklecia'||tab==='umiejetnosci')&&<>
   {toggle('taught','Tylko z nauczycielem')}
   <label className="limitPN">Dostępne PN<input type="number" min="0" placeholder="—" value={value.lp||''} onChange={field('lp')}/></label>
  </>}
 </>
}

export function ArmorFilters({rows,heroTags,value,update}){
 const change=key=>e=>update({...value,[key]:e.target.value})
 const {tags,skills,noSkill,noAttribute}=gearOptions(rows,value,fitsArmor)
 const eligible=rows.filter(r=>fitsArmor(r,{...value,bonus:''}))
 const bonus=choices(eligible.flatMap(r=>[...r.grants,...(r.bonus||[]).filter(([tag,n])=>!protection.includes(tag)&&n>0).map(([tag])=>tag)]),value.bonus)
 const number=(tag,caption)=><label key={tag}>{caption}<input type="number" min="0" placeholder="—" value={value[tag]||''} onChange={change(tag)}/></label>
 return <div className="weaponFilters armorFilters">
  <select aria-label="Premia pancerza" value={value.bonus||''} onChange={change('bonus')}>
   <option value="">Wszystkie premie</option>
   {bonus.map(key=><option key={key} value={key}>{attributes[key]||key}</option>)}
  </select>
  <select aria-label="Umiejętność wymagana przez pancerz" value={value.skill||''} onChange={change('skill')}>
   <option value="">Wymagana umiejętność</option>{noSkill&&<option value="none">Bez umiejętności</option>}
   {skills.map(k=><option key={k}>{k}</option>)}
  </select>
  <select aria-label="Cecha wymagana przez pancerz" value={value.attribute||''} onChange={change('attribute')}>
   <option value="">Wymagana cecha</option>{noAttribute&&<option value="none">Bez wymaganej cechy</option>}
   {tags.map(k=><option key={k} value={k}>{attributes[k]}</option>)}
  </select>
  <select aria-label="Sortowanie pancerzy" value={value.sort||'name'} onChange={change('sort')}>
   <option value="name">Nazwa od A do Z</option><option value="-name">Nazwa od Z do A</option>
   {[...protection,'requirement','gold'].map(k=><optgroup key={k} label={attributes[k]||(k==='gold'?'Wartość':'Wymagania')}>
    {['-',''].map(sign=><option key={sign} value={sign+k}>{attributes[k]||(k==='gold'?'Wartość':'Wymagania')} {sign?'↓':'↑'}</option>)}
   </optgroup>)}
  </select>
  <details className="heroStats">
   <summary>Minimalna ochrona i twoje cechy{[...protection,...heroTags].some(k=>value[k])?' · filtr aktywny':''}</summary>
   <div className="heroValues">{protection.map(k=>number(k,attributes[k]))}</div>
   {heroTags.length>0&&<><p>Twoje cechy · pokaż wyposażenie, na które wystarczą podane wartości.</p>
    <div className="heroValues">{heroTags.map(k=>number(k,attributes[k]))}</div></>}
  </details>
 </div>
}

function List({title,rows,tab,note}){
 if(!rows.length)return null
 const links=rows.map((r,j)=><li key={j}><a href={href(tab,r.id)}>{r.title||r.name}</a>{r.variant&&<small> · {r.variant}</small>}</li>)
 return <section><h2>{title} · {rows.length}</h2>{note&&<p className="hint">{note}</p>}
  <ul className="atlasLinks">{links.slice(0,8)}</ul>
  {links.length>8&&<details><summary>Pokaż pozostałe ({links.length-8})</summary><ul className="atlasLinks">{links.slice(8)}</ul></details>}
 </section>
}

function Town({r}){
 return <>
  <List title="Kamienie teleportacyjne" rows={r.ports} tab="teleporty"/>
  <List title="Handlarze" rows={r.traders} tab="handlarze"/>
  <List title="Nauczyciele" rows={r.teachers} tab="nauczyciele"/>
  <List title="Zadania" rows={r.tasks} tab=""/>
  <List title="Postacie" rows={r.npcs} tab="postacie" note="Powiązanie wynika z miejsca rozmowy lub bliskości znanej postaci. Wędrowne postacie mogą zmieniać miejsce pobytu."/>
  <List title="Przedmioty w okolicy" tab="przedmioty" note="Wyposażenie i klucze w promieniu 120 m od znanych postaci." rows={r.items.map(v=>({...v.item,variant:v.name+' · ok. '+v.distance+' m'}))}/>
 </>
}

function Person({r,g}){
 const equipment=g.equipment(r.id)
 return <>
  <div className="atlasActions">
   {r.trader&&<a href={href('handlarze',r.id)}>Handel · {r.trader.items.length+r.trader.extra.length} towarów</a>}
   {r.teacher&&<a href={href('nauczyciele',r.id)}>Nauka · {r.teacher.lessons.length} lekcji</a>}
  </div>
  <List title="Powiązane zadania" rows={r.tasks} tab="" note="Postać uczestniczy w rozmowach związanych z tymi zadaniami. Nie zawsze jest zleceniodawcą."/>
  <List title="Wyposażenie i łup" tab="przedmioty" note="Zawartość może być losowa. Nie wszystkie przedmioty można odebrać." rows={equipment.map(v=>({...v.item,variant:v.kind}))}/>
 </>
}

export function Price({prices,alt}){
 return prices?.map(({cost,otherCost,requirements,shared},i)=><div className="lessonPrice" key={i}>
  {shared&&<small>Ogólna cena w menu nauki</small>}
  <b>{cost.toLocaleString('pl-PL')} szt. złota</b>
  {otherCost&&otherCost!==cost&&<small>Balans {alt?'standardowy':'alternatywny'} · {otherCost.toLocaleString('pl-PL')} szt. złota</small>}
  {requirements.map(text=><small key={text}>{text}</small>)}
 </div>)
}

function Ability({r,g}){
 const magic=r.kind==='spell'
 const damage=r.projectile?.damage
 const element=({4:'Ogień',5:'Lód',6:'Błyskawice'})[r.projectile?.damageType]
 const mode=({MagicInstant:'Natychmiastowe',MagicSummon:'Przywołanie',MagicProjectile:'Pocisk'})[r.cast]
 return <>
  <div className="itemStats">
   {!r.scroll&&r.lp>0&&<div><small>Koszt nauki</small><strong>{r.lp}</strong> PN</div>}
   {magic&&r.minMana!=null&&<div><small>Mana</small><strong>{r.minMana}{r.maxMana>r.minMana&&'–'+r.maxMana}</strong></div>}
   {damage>0&&<div><small>Obrażenia pocisku</small><strong>{damage}</strong></div>}
   {damage>0&&element&&<div><small>Typ obrażeń</small><strong>{element}</strong></div>}
   {mode&&<div><small>Rzucanie</small><b>{mode}</b></div>}
   {r.duration&&<div><small>Czas efektu według opisu</small><strong>{r.duration} s</strong></div>}
   {r.reload>0&&<div><small>Opóźnienie przeładowania</small><strong>{r.reload.toLocaleString('pl-PL')} s</strong></div>}
   {!r.scroll&&r.needs.map(([tag,n])=><div key={tag}><small>{attributes[tag]}</small><strong>min. {n}</strong></div>)}
  </div>
  {damage>0&&<p className="hint">Wartość bazowa pocisku. Faktyczne obrażenia zależą od warunków walki.</p>}
  {r.desc&&<p className="objective">{r.desc}</p>}
  {!r.scroll&&r.skills.length>0&&<p>Wymagana znajomość · {r.skills.map((s,i)=><React.Fragment key={i}>{i>0&&', '}
   {s.name?<a href={href(s.spell?'zaklecia':'umiejetnosci',s.id)}>{s.name}</a>:'Nie ustalono nazwy'}</React.Fragment>)}</p>}
  {!r.scroll&&<Price prices={g.prices.get('*/'+r.id)} alt={g.alt}/>}
  {r.teachers.length>0?<section><h2>Gdzie się nauczyć</h2><div className="teacherCards">{r.teachers.map(t=><div key={t.id} className="objective">
   <a href={href('nauczyciele',t.id)}>{t.name}{t.place&&' · '+t.place}</a>
   <Price prices={g.prices.get(t.id+'/'+lower(r.id))} alt={g.alt}/>
  </div>)}</div></section>:!r.scroll&&<p className="hint">Nie zidentyfikowano nauczyciela w tym zestawie.</p>}
  {r.id==='perk_acrobatic'&&<section>
   <h2>Alternatywny sposób zdobycia Akrobatyki</h2>
   <p>Możesz zdobyć Akrobatykę bez nauczyciela, skacząc z dużej wysokości do wody.</p>
   <h3>Dokładne warunki</h3>
   <ul>
    <li>Postać musi spadać przez <strong>ponad 7,45 sekundy</strong>.</li>
    <li>Ze spadania musi przejść bezpośrednio do pływania.</li>
    <li>Akrobatyka nie może być już aktywna. Dla pewności zdejmij Pierścień kota.</li>
    <li>Nie ma wymagań dotyczących poziomu postaci, zdolności łowieckich, złota ani punktów nauki.</li>
    <li>Możesz skoczyć w dowolnym miejscu.</li>
   </ul>
  </section>}
  <List title="Powiązane przedmioty" rows={r.items} tab="przedmioty"/>
  <List title="Inne warianty" rows={r.variants.map(v=>({...v,variant:v.scroll?'Zwój':'Zaklęcie'}))} tab="zaklecia"/>
 </>
}

export function AtlasCard({row:r,g,tab,location,sources}){
 const place=r.town
 return <>
  <div className="crumb">{atlasSections[tab]} · {r.school&&r.school+' · '}{r.category}</div>
  <h1>{r.name}</h1>
  {place&&<a href={href('miejscowosci',cityId(place))}>Przewodnik · {place} →</a>}
  {r.source&&<p className="hint">Pochodzenie · {r.source}{r.changed&&' · Zmiana · '+r.changed}</p>}
  {tab==='miejscowosci'&&<Town r={r}/>}
  {tab==='postacie'&&<>{location}<Person r={r} g={g}/></>}
  {r.kind&&<Ability r={r} g={g}/>}
  {tab==='bonusy'&&<>
   <div className="itemStats">{r.stats.map(([tag,n])=><div key={tag}><small>{attributes[tag]}</small><strong>+{n}</strong></div>)}</div>
   {r.desc&&<p>{r.desc}</p>}
   {r.quest?<a href={href('',r.quest)}>Zobacz, jak zdobyć nagrodę →</a>:<p className="hint">{r.confirmed?'Opis gry potwierdza trwały efekt.':'W danych jest premia do cechy. Opis gry nie potwierdza czasu jej działania.'}</p>}
   {r.permanentRecipe&&<p><a href={href('przepisy',r.permanentRecipe)}>Przepis</a> wymaga umiejętności „{g.label('Perk_PotionPerm')}”.{!r.confirmed&&' To wskazówka dotycząca trwałości premii.'}</p>}
  </>}
  {r.item&&<>
   {r.arrivals?.map(point=><p key={point.join()}><a href={'#mapa/'+point.join()}>Pokaż cel teleportacji na mapie →</a></p>)}
   <a href={href('przedmioty',r.item.id)}>Zobacz kartę przedmiotu →</a>
   <section><h2>{tab==='teleporty'?'Gdzie zdobyć kamień':'Gdzie zdobyć'}</h2>{sources}</section>
  </>}
 </>
}
