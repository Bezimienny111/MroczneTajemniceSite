import React from 'react'
import {decisions,liveActions,locations,losses,outcome,serviceOwner} from './catalog.mjs'
import {questPoints} from './map.mjs'
import {characterId} from './atlas.mjs'
import {Nearby,Positions,Sources,Tutors} from './Directory'
import {attributes,conversationContext,counters,factions,groups,hamlarRoute,kanRoute,lower,player,regular,reward,rewardsAfter,split,system,timeLimit,unresolvedStart} from './guide.mjs'

export const discord='https://discord.gg/hP2g4MQS5T'
const fieldNames={ExperiencePoints:'Nagroda PD',FinishedQuests:'Wymagane zadania',DeliveryEntities:'Cele',DeliveryAmounts:'Liczba',
 DestinationEntity:'Odbiorca lub miejsce',LogTopic:'Tytuł',Type:'Rodzaj',Name:'ID',EnclaveSuccessAmount:'Reputacja lokalna',
 PoliticalSuccessAmount:'Reputacja frakcji',Folder:'Obszar',Owner:'Rozmówca',ConditionType:'Warunek',Quest:'Powiązane zadanie',
 CondPlayerKnows:'Wymagane zdarzenia',CondPlayerKnowsNot:'Wykluczenia',CondItems:'Przedmioty',CondItemAmounts:'Liczba przedmiotów',
 actions:'Polecenia',cue:'Opcja rozmowy',lines:'Kwestie',Parent:'Wcześniejsza rozmowa'}
const types=['Dostawa','Rozmowa','Walka','Pojedynek','Wypędzenie','Arena','Eskorta','Wyprawa','Dotarcie do celu','Poszukiwania','Przejęcie osady','Skrzynia','Pojedynek','Zaklęcie']
const signed=n=>Number(n)>0?'+'+n:n
const itemName=(g,key)=>g.label(key)||'Przedmiot o nieznanej nazwie'

function Link({id,g}){
 const key=lower(id)
 const active=g.quests.has(key)
 const link=active?key:g.former(key).link
 if(link)return <a href={'#'+encodeURIComponent(link)}>{g.title(id)}</a>
 return <>{g.title(id)} <small>W tym zestawie sprawdź w dzienniku, czy ten warunek nadal obowiązuje.</small></>
}
function Person({i,g}){
 const who=g.label(i.Owner)
 const place=locations(i)||g.people.get(lower(i.Owner))?.place
 return <>{system(i)?(g.cue(i)?'Wykonaj czynność':'Gra sprawdza warunek automatycznie'):
  <>{who&&characterId(lower(i.Owner))&&g.people.has(lower(i.Owner))&&g.points(i.Owner).length?<a href={'#postacie/'+encodeURIComponent(lower(i.Owner))}>{who}</a>:who||'Nieznany rozmówca'}{place&&<span className="hint"> · {place}</span>}</>}
  {g.cue(i)&&i.InfoType!=='1'&&<q>{g.cue(i)}</q>}</>
}
function Requirements({i,g,id,warning=false}){
 const result=[]
 const put=value=>result.push(<li key={result.length}>{value}</li>)
 const {steps,uncertain}=conversationContext(g,i)
 for(const choices of steps){
  put(<>{choices.length>1?(warning?'Powiązane rozmowy':'Tę opcję może odblokować jedna z rozmów'):'Najpierw porozmawiaj'}
   {choices.map(o=><span key={o.Name} className="source">
    {o.Quest&&lower(o.Quest)!==id&&o.ConditionType==='7'&&<>W trakcie zadania „<Link id={o.Quest} g={g}/>”<br/></>}
    <Person i={o} g={g}/>
   </span>)}</>)
 }
 if(i.Quest&&lower(i.Quest)!==id){
  put(<>{({'6':'Przed rozpoczęciem','7':'W trakcie','8':'Po osiągnięciu celu','10':'Po ukończeniu'})[i.ConditionType]||'Sprawdź w dzienniku'} · <Link id={i.Quest} g={g}/></>)
 }
 const quantities=split(i.CondItemAmounts)
 const container=i.CondItemContainer&&!player(i.CondItemContainer)?g.label(i.CondItemContainer)||'inna postać':''
 split(i.CondItems).forEach((item,n)=>{
  const counter=counters[lower(item)]
  if(counter)put('Wymagany stan licznika osiągnięcia ('+counter+') · '+quantities[n])
  else put(<>{container?'Ekwipunek postaci · '+container+' · ':quantities[n]!=='0'?'Przygotuj ':''}
   {quantities[n]==='0'?'Wymagany brak przedmiotu':(quantities[n]||1)+' ×'} {itemName(g,item)}</>)
 })
 if(i.CondWearsItem)put('Załóż · '+split(i.CondWearsItem).map(k=>itemName(g,k)).join(', '))
 const skills=split(i.CondHasSkill).map(g.label)
 const known=Array.from(new Set(skills.filter(Boolean)))
 if(known.length)put((known.length===1?'Wymagana umiejętność':'Wymagane umiejętności')+' · '+known.join(', '))
 for(const skill of known)if(g.teachers.some(t=>t.items.includes(skill)))put(<details><summary>Kto uczy · {skill}</summary><Tutors g={g} skill={skill}/></details>)
 if(skills.some(name=>!name))put('Nie udało się ustalić wszystkich wymaganych umiejętności.')
 if(Number(i.GoldCost)>0)put('Przygotuj '+i.GoldCost+' szt. złota')
 const levels=split(i.CondReputAmount),relations=split(i.CondReputRelation)
 split(i.CondReputGroup).forEach((key,n)=>{
  if(levels[n]===undefined)return
  const group=attributes[key]||'Reputacja · '+(groups[key]||g.label(key)||'nie ustalono grupy')
  put(group+' · '+({MIN:'co najmniej ',MAX:'najwyżej '}[relations[n]]||'próg ')+levels[n])
 })
 if(i.CondOwnerNearEntity)put('Rozmówca musi być w pobliżu celu · '+(g.label(i.CondOwnerNearEntity)||'nie ustalono miejsca'))
 const people=Array.from(new Set(split(i.CondSecondaryNPC).map(g.label).filter(Boolean)))
 if(people.length)put('Dostępność zależy od losów postaci · '+people.join(', '))
 if(i.CondPlayerPartyMember)put('Sprawdź skład drużyny.')
 const parent=g.infos.get(lower(i.Parent))?.data
 if(!warning&&[i,parent].some(o=>o?.ConditionType==='4'&&lower(o.Quest)===id)&&timeLimit(g.quests.get(id)?.data||{}))put('Po upływie terminu.')
 if(!warning&&uncertain&&!result.length)put('Nie ustalono, co odblokowuje tę rozmowę.')
 return result.length?<ul>{result}</ul>:null
}
function Dialog({i,g,id,warning=false}){
 const effects=new Set()
 const penalties=new Set()
 const choice=i.InfoType==='3'&&g.cue(i)
 const lost=choice?losses(i,id,g):[]
 for(const action of liveActions(i)){
  const [cmd,src,dst,arg,amount]=action
  if(cmd==='attack'&&player(action[2])){
   const who=['npc','owner'].includes(lower(src))?g.label(i.Owner):g.label(src)
   effects.add(arg==='Duel'?'Rozpocznie się pojedynek.':(who?who+' może cię zaatakować.':'Przygotuj się na walkę.'))
  }
  if(cmd==='startrevolution')effects.add('Wybuchnie walka o osadę.')
  if(['settradeenabled','setteachenabled'].includes(cmd)&&['true','false'].includes(lower(arg))){
   const who=g.label(serviceOwner(i,src))
   const role=cmd==='settradeenabled'?'handel':'naukę'
   if(who)effects.add((lower(arg)==='true'?'Odblokujesz ':'Stracisz ')+role+' u postaci „'+who+'”.')
  }
  if(cmd==='modreputenc'||cmd==='modreputpol'){
   const key=cmd==='modreputenc'?dst:arg
   const group=groups[key]||g.label(key)
   if(group&&Number(amount)<0)penalties.add(group+' −'+Math.abs(Number(amount)))
   else if(group&&Number(amount)>0)effects.add('Reputacja · '+group+' '+signed(amount))
  }
  if(cmd==='succeedquest'&&lower(arg)===id)effects.add('Zadanie zakończy się sukcesem.')
  if(cmd==='closequest'&&lower(arg)===id)effects.add(choice?'Ten wybór zamyka zadanie.':'Zadanie zostaje zamknięte.')
  if(cmd==='failquest'&&lower(arg)===id)effects.add(choice?'Ten wybór kończy zadanie porażką.':'Zadanie kończy się porażką.')
  const benefit=reward(action)
  if(benefit==='xp')effects.add(arg+' PD w rozmowie')
  if(benefit==='item')effects.add('Otrzymasz '+(amount||1)+' × '+itemName(g,arg))
  if(['give','erase'].includes(cmd)&&player(src)&&!counters[lower(arg)])effects.add('Oddajesz '+(amount||1)+' × '+itemName(g,arg))
 }
 return <div className="dialogue">
  <Requirements i={i} id={id} g={g} warning={warning}/>
  <strong><Person i={i} g={g}/></strong>
  {effects.size>0&&<div className="effects">{Array.from(effects).join(' · ')}</div>}
  {penalties.size>0&&<div className="repLoss">Spadek reputacji · {Array.from(penalties).join(' · ')}</div>}
  {lost.length>0&&<details className="risk"><summary>Możesz stracić inne zadania · {lost.length}</summary>
   {lost.map(({entry,failed})=><div key={entry.id}>{failed?'Porażka':'Zamknięcie'} · <Link id={entry.id} g={g}/></div>)}
  </details>}
 </div>
}
function Risks({rows,entry,g}){
 const {id,q}=entry
 const choices=[]
 const events=new Map()
 for(const i of rows){
  if(i.InfoType==='3'&&g.cue(i)){
   choices.push(i)
   continue
  }
  const other=g.quests.get(lower(i.Quest))?.quest
  const failure=liveActions(i).some(([cmd,,,arg])=>cmd==='failquest'&&lower(arg)===id)
  const outcome=failure?'może zakończyć się porażką':'może się zamknąć'
  let trigger=''
  if(i.ConditionType==='4'&&lower(i.Quest)===id&&timeLimit(q))trigger='Po upływie limitu czasu'
  else if(other&&other.id!==id&&!other.noTitle){
   const when={'6':'Przed rozpoczęciem zadania','7':'W trakcie zadania','8':'Po osiągnięciu celu zadania','10':'Po ukończeniu zadania'}[i.ConditionType]
   if(when)trigger=when+' „'+other.title+'”'
  }
  if(!trigger&&!system(i)&&g.label(i.Owner))trigger='Przy spotkaniu z postacią „'+g.label(i.Owner)+'”'
  const combat=liveActions(i).some(([cmd,,target])=>cmd==='startrevolution'||(cmd==='attack'&&player(target)))
  const conditions=i.CondItems||i.CondSecondaryNPC||conversationContext(g,i).steps.length
  if(!trigger&&!conditions&&!combat&&!failure)continue
  const note=(trigger?trigger+' zadanie ':'Zadanie ')+outcome+'.'+(combat?' Przygotuj się na walkę.':'')
  const key=conditions?i.Name:note
  events.set(key,<div key={key}><p>{note}</p>
   {!!conditions&&<Requirements i={i} id={lower(i.Quest)||id} g={g} warning/>}
  </div>)
 }
 if(!events.size&&!choices.length)return null
 return <details className="risk"><summary>Co może przerwać zadanie?</summary>
  {Array.from(events.values())}
  {choices.map(i=><Dialog key={i.Name} i={i} id={id} g={g} warning/>)}
 </details>
}
function Conversations({rows,g,id}){
 // Merge identical visible replies only when their parent adds no instructions.
 const shown=new Map()
 for(const i of rows){
  const {Name,SortID,Parent,ClearChildren,...fields}=i
  const {steps,uncertain}=conversationContext(g,i)
  const key=g.cue(i)&&!steps.length&&!uncertain?JSON.stringify(fields):Name
  shown.set(key,i)
 }
 return Array.from(shown.values(),i=><Dialog key={i.Name} id={id} g={g} i={i}/>)
}
function Objective({entry,g}){
 const {q}=entry
 const items=split(q.DeliveryEntities),counts=split(q.DeliveryAmounts)
 const delivery=['0','11'].includes(q.Type)
 const verb={'0':'Zbierz wymagane przedmioty.','1':entry.id==='pc_hero_fifthtemple'?'Przeczytaj księgę w klasztorze.':'Porozmawiaj ze wskazanymi postaciami.','2':'Pokonaj wskazanych przeciwników.',
 '3':'Wygraj pojedynek.','4':'Wypędź wskazaną postać.','5':'Wygraj walkę na arenie.','6':'Doprowadź postać do celu.',
 '7':'Podążaj za przewodnikiem.','8':'Dotrzyj do wyznaczonego miejsca.','10':'Sprawdź, kto kontroluje wymienione osady.',
 '11':'Sprawdź zawartość skrzyni.','12':'Pokonaj wskazanych przeciwników.'}[q.Type]
 const destination=split(q.DestinationEntity).filter(k=>!player(k)&&k!=='0').map(g.label).filter(Boolean)
 const spell=g.label(q.SpellName)
 return <>
  {spell?<p>Rzuć {/_scrolls?$/i.test(q.SpellName)?'ze zwoju ':''}zaklęcie <strong>„{spell}”</strong> na wskazany cel.</p>:
   <p>{q.Type==='0'&&destination.length?'Zbierz wymienione przedmioty i dostarcz je do wskazanego celu.':
    verb&&(q.Type!=='1'||items.length)?verb:'Sprawdź szczegóły celu w dzienniku gry.'}</p>}
  {items.map((item,k)=>{
   if(q.Type==='8'&&player(item))return null
   const gifts=delivery?regular((g.gifts.get(lower(item))||[]).map(x=>x.info)):[]
   const unique=Array.from(new Set(gifts.filter(i=>liveActions(i).some(a=>reward(a)==='item'&&lower(a[3])===lower(item)))))
   const product=g.items.get(lower(item))
   return <div className="objective" key={k}><b>{(delivery||Number(counts[k])>1)&&(counts[k]||1)+' × '}{product?<a href={'#przedmioty/'+encodeURIComponent(product.id)}>{product.name}</a>:g.label(item)||'Nie ustalono nazwy celu'}</b>
    {delivery?<Sources g={g} id={lower(item)} place={entry.place} quest/>:<Nearby g={g} id={item} place={entry.place}/>}
    {unique.length>0&&<details><summary>Możliwe źródła w rozmowach · {unique.length}</summary>
     <Conversations g={g} id={entry.id} rows={unique}/></details>}
   </div>
  })}
  {destination.length>0&&<p>{q.Type==='11'?'Przeszukaj':delivery?'Odbiorca lub miejsce':'Cel podróży'} · <b>{destination.join(', ')}</b></p>}
 </>
}

function changeDescription(c,g){
 const name=c.value?.Name||c.old?.Name
 const what=c.kind==='q'?'zadanie':'dialog'
 if(!c.old)return 'Dodano '+what+' · '+name
 if(!c.value)return 'Usunięto '+what+' · '+name
 return 'Zmieniono '+what+' · '+name
}
function detailValue(k,v){
 if(!v)return '—'
 if(k==='actions')return v.map(a=>a.filter(Boolean).join(' ')).join(' / ')
 return Array.isArray(v)?v.join(', '):v
}
function Changes({entry,g}){
 const rows=g.changes.get(entry.id)||[]
 if(!rows.length)return <p>Brak wykrytych zmian w skryptach tej konfiguracji.</p>
 return g.order.map(mod=>{
  const own=rows.filter(c=>c.mod===mod)
  if(!own.length)return null
  const files=own.filter(c=>c.path)
  const texts=own.filter(c=>c.kind==='text'||c.kind==='title')
  const assets=own.filter(c=>c.kind==='asset')
  return <details key={mod.id} className="delta"><summary>{mod.title} <small>{[files.length?'Skrypty · '+files.length:'',texts.length?'Teksty · '+texts.length:'',assets.length?'Obiekty · '+assets.length:''].filter(Boolean).join(' / ')}</small></summary>
   {files.map((c,index)=><div key={index}><b>{changeDescription(c,g)}</b>
    {c.old&&c.value&&c.fields.map(k=><div key={k} className="diff">{fieldNames[k]||k} · {detailValue(k,c.old[k])} → {detailValue(k,c.value[k])}</div>)}
    <small>{c.path}</small></div>)}
   {texts.length>0&&<p>Teksty · {texts.map(t=>t.name).join(', ')}</p>}
   {assets.map((c,n)=><div key={c.file+n}>{g.label(c.name)} · {c.what}<small>{c.file}</small></div>)}
  </details>
 })
}
function Places({entry,g}){
 const available=entry.targets.filter(t=>t!=='sh'&&g.label(t)&&g.world.places.has(t))
 if(!available.length)return null
 return <details className="places"><summary>Gdzie szukać · postacie i przedmioty ({available.length})</summary>
  <p>Współrzędne XYZ zapisane w warstwach świata, w centymetrach. Rutyny NPC i zdarzenia w grze mogą zmienić te miejsca. Liczba pozycji nie oznacza liczby sztuk w ekwipunku.</p>
  {available.map(t=><details key={t}><summary>{g.label(t)} {g.people.get(t)?.place&&'· '+g.people.get(t).place}</summary>
   <Nearby g={g} id={t} place={entry.place}/>
   {g.world.places.get(t).map(row=><div key={row.path}>
    <b>{row.disabled?'Sektor wyłączony':row.active?'Sektor aktywny':'Stan sektora nieznany'}</b> · {row.coords.length} poz.
    {!row.disabled&&<Positions points={row.coords}/>}
   </div>)}
  </details>)}
 </details>
}
function HamlarSteps({route,g}){
 const {hamlar,reddock,tristan,defence,gelford,javier}=route
 return <>
  <section><h2><i>1</i> Przepędź orków z Ardei</h2>
   <p>Po walce porozmawiaj z Hamlarem o tym, kto będzie bronił wioski.
    {tristan&&<> Zadanie możesz przyjąć na dwa sposoby. Wybierz jeden z nich.</>}</p>
   <div className="dialogue"><strong>Hamlar</strong> · Zapytaj o Reddock, a potem o wiadomość dla buntowników.
    <q>{g.cue(reddock)}</q>
    <q>{g.cue(hamlar)}</q>
   </div>
   {tristan&&<div className="dialogue"><strong>Tristan</strong> · Najpierw zapytaj Hamlara o obrońców.
    <q>{g.cue(defence)}</q> Następnie porozmawiaj z Tristanem.
    <q>{g.cue(tristan)}</q>
   </div>}
  </section>
  <section><h2><i>2</i> Odszukaj Javiera w Reddock</h2>
   <p>Javier dowodzi rebeliantami w Reddock. {g.cue(gelford)&&<>Po drodze możesz powiedzieć Gelfordowi „{g.cue(gelford)}”. Ta rozmowa nie kończy zadania.</>}</p>
  </section>
  <section><h2><i>3</i> Przekaż Javierowi wiadomość</h2>
   <div className="dialogue"><strong>Javier</strong><q>{g.cue(javier)}</q></div>
   <p>Jeśli nie widzisz tej kwestii, sprawdź w dzienniku, czy przyjąłeś zadanie.</p>
  </section>
 </>
}

function KanSteps({route,g}){
 const {ask,reputation,gold,pay,delay,spell}=route
 return <>
  <div className="alertNote"><strong>Masz 1 dzień. Przygotuj {gold} sztuk złota.</strong>
   <p>Idź do Kana w Faring jeszcze tego samego dnia. Jeśli się spóźnisz, przy spotkaniu z Gnarem, Gorokiem lub Kanem orkowie cię zaatakują i stracisz szansę na ukończenie zadania.</p>
   <p>Nie proś o więcej czasu. Po odpowiedzi „{delay}” Kan rozkaże cię zabić.</p>
  </div>
  <section><h2><i>1</i> Przyjmij wezwanie do Kana</h2>
   <p>Po ukończeniu zadania „<Link id="kerth_freenordmar" g={g}/>” w Faring zaczepi cię Gnar lub Gorok.
    Wystarczy rozmowa z jednym z nich. Potrzebujesz co najmniej {reputation} punktów reputacji u orków.</p>
   <div className="dialogue"><strong>Gnar lub Gorok</strong><q>{ask}</q></div>
  </section>
  <section><h2><i>2</i> Zapłać Kanowi</h2>
   <p>Kan żąda {gold} sztuk złota za pomoc mieszkańcom Nordmaru w walce z orkami. Wybierz odpowiedź poniżej i dokończ rozmowę.</p>
   <div className="dialogue"><strong>Kan</strong><q>{pay}</q></div>
   {spell&&<details><summary>Jak uniknąć zapłaty</summary>
    <p>Po przyjęciu wezwania od Gnara lub Goroka spróbuj rzucić na Kana zaklęcie „{spell}” przed rozmową.
     Jeśli czar zadziała, zadanie powinno się zakończyć. Sprawdź wpis w dzienniku. Tej drogi nie sprawdzono w grze.</p>
   </details>}
  </section>
 </>
}

function Choices({entry,g,groups}){
 return groups.map(rows=>{
  const {Parent,Owner}=rows[0]
  const parent=g.infos.get(lower(Parent))?.data
  const timed=parent?.ConditionType==='4'&&lower(parent.Quest)===entry.id&&timeLimit(entry.q)
  const risk=rows.some(i=>entry.phases.risk.includes(i))
  const body=<>
   {timed&&<p>Te odpowiedzi dotyczą rozmowy po upływie terminu.</p>}
   {parent?.InfoType==='3'&&g.cue(parent)&&<p>Wcześniejsza odpowiedź „{g.cue(parent)}”</p>}
   <p>W zależności od spełnionych warunków możesz zobaczyć tylko część tych odpowiedzi.</p>
   {rows.map(i=><div key={i.Name} className={entry.phases.risk.includes(i)?'badChoice':'otherChoice'}>
    <b>{outcome(i,entry.id)}</b>
    <Dialog i={i} id={entry.id} g={g} warning/>
   </div>)}
  </>
  const heading='Wybory i konsekwencje · '+g.label(Owner)
  return risk?<details key={Parent} className="risk"><summary>{heading} — ryzyko utraty zadania</summary>{body}</details>:
   <section key={Parent}><h2>{heading}</h2>{body}</section>
 })
}

function Steps({entry,g,start,finish:allFinishes,compared}){
 const finish=allFinishes.filter(i=>!compared.has(i))
 const options=start.filter(i=>!unresolvedStart(g,i))
 const uncertain=start.filter(i=>unresolvedStart(g,i))
 const extra=regular(entry.phases.during).filter(i=>!compared.has(i)&&!system(i)&&g.cue(i))
 if(!start.length&&!allFinishes.length&&!extra.length)return <section>
  <h2>Cel zadania</h2><Objective entry={entry} g={g}/>
  <p>W tym wpisie nie ma osobnych rozmów rozpoczynających ani kończących zadanie. Po wykonaniu celu sprawdź dziennik.</p>
 </section>
 if(!start.length&&finish.length===1&&system(finish[0])&&counters[lower(finish[0].CondItems)])return <section>
  <h2>Warunek osiągnięcia</h2>
  <p>Gra śledzi postęp automatycznie. Nie udało się potwierdzić, które czynności zwiększają licznik.</p>
  <Dialog i={finish[0]} id={entry.id} g={g}/>
 </section>
 return <>
  <section><h2><i>1</i> Jak zacząć</h2>
   {options.length===1&&!system(options[0])&&options[0].InfoType==='3'&&g.cue(options[0])&&<p>Wybierz w rozmowie cytowaną odpowiedź.</p>}
   {options.length>1&&<p>Wybierz jeden z dostępnych sposobów rozpoczęcia zadania.</p>}
   {options.length?<Conversations g={g} id={entry.id} rows={options}/>:
    <p>Nie potwierdzono pierwszej rozmowy. Sprawdź w dzienniku, czy cel jest już aktywny.</p>}
   {uncertain.length>0&&<details><summary>Rozmowy o niepotwierdzonej dostępności</summary>
    <p>Nie wiadomo, co odblokowuje te kwestie w wybranym zestawie. Nie traktuj ich jako obowiązkowych kroków.</p>
    <Conversations g={g} id={entry.id} rows={uncertain}/></details>}
  </section>
  <section><h2><i>2</i> Co zrobić</h2><Objective entry={entry} g={g}/>
   {extra.length>0&&<details><summary>Rozmowy w trakcie zadania · {extra.length}</summary>
    <Conversations g={g} id={entry.id} rows={extra}/></details>}
  </section>
  <section><h2><i>3</i> Jak zakończyć</h2>
   {finish.length===1&&finish[0].InfoType==='3'&&!system(finish[0])&&g.cue(finish[0])&&<p>Po wykonaniu celu wybierz tę odpowiedź w rozmowie.</p>}
   {finish.length>1&&new Set(finish.map(g.cue)).size>1&&<p>Dostępne zakończenie zależy od przebiegu zadania. Porównaj warunki poniżej.</p>}
   {finish.length?<Conversations g={g} id={entry.id} rows={finish}/>:allFinishes.length?
    <p>O zakończeniu decyduje odpowiedź w rozmowie. Sprawdź skutki wyborów poniżej.</p>:
    <p>{['2','3','4','5','8','10','12','13'].includes(entry.q.Type)?
     'Po wykonaniu celu sprawdź w dzienniku, czy zadanie zakończyło się automatycznie.':
     'Nie ustalono, komu zgłosić wykonanie zadania. Sprawdź wpis w dzienniku.'}</p>}
  </section>
 </>
}

function Impact({entry,g,start,route}){
 const rows=g.changes.get(entry.id)||[]
 const first=rows.find(c=>c.kind==='q')
 const original=first?.old
 const {q}=entry
 const starts=start.filter(i=>!system(i)&&!unresolvedStart(g,i)&&g.label(i.Owner)&&rows.some(c=>c.kind==='i'&&!c.old&&c.path===g.infos.get(lower(i.Name)).path))
 const notes=[]
 if(first&&!original)notes.push('Zadanie dodane przez mod · '+first.mod.title)
 if(original&&lower(original.Name)===entry.id){
  if(original.ExperiencePoints!==q.ExperiencePoints)notes.push('Nagroda zmieniła się z '+(original.ExperiencePoints||0)+' na '+(q.ExperiencePoints||0)+' PD.')
  if(original.EnclaveSuccessAmount!==q.EnclaveSuccessAmount&&Number(q.EnclaveSuccessAmount))
   notes.push('Zmiana reputacji · '+(g.label(q.EnclaveSuccess)||entry.place)+' · '+signed(q.EnclaveSuccessAmount))
  if(original.DeliveryAmounts!==q.DeliveryAmounts||original.DeliveryEntities!==q.DeliveryEntities)
   notes.push('Zmieniły się cele zadania. Powyżej znajdziesz aktualne wymagania.')
 }
 for(const i of starts){
  const mod=g.infos.get(lower(i.Name)).mod
  if(!mod)continue
  if(i===route?.tristan)notes.push(mod.title+' pozwala przyjąć zadanie również u Tristana.')
  else if(original)notes.push(mod.title+' dodaje rozmowę na początku zadania · '+g.label(i.Owner))
 }
 if(start.some(i=>unresolvedStart(g,i))&&starts.length===0&&entry.scripts.size){
  for(const i of start.filter(i=>!unresolvedStart(g,i)&&g.cue(i))){
   const source=g.infos.get(lower(i.Name)).mod
   if(source)notes.push(source.title+' · Aby zacząć, spróbuj wybrać „'+g.cue(i)+'”')
  }
 }
 if(!notes.length&&entry.scripts.size)notes.push('Mody zmieniają zadanie lub powiązane rozmowy. Nie ustalono, czy zmienia to przebieg zadania.')
 if(!notes.length&&rows.length)notes.push('Zmiany dotyczą tekstów lub obiektów. Nie potwierdzono zmiany przebiegu zadania.')
 return notes.length?<><h3>Wpływ modów</h3>{Array.from(new Set(notes),note=><p key={note}>{note}</p>)}</>:null
}

function Technical({entry,g}){
 const {id,q}=entry
 const related=new Set(entry.dialogs)
 for(const i of entry.dialogs){
  const parent=g.infos.get(lower(i.Parent))?.data
  if(parent)related.add(parent)
  for(const flag of split(i.CondPlayerKnows))for(const o of g.events.get(lower(flag))||[])related.add(o)
 }
 return <>
  <b>{q.Name}</b><small>{g.quests.get(id).path}</small>
  {split(q.FinishedQuests).filter(key=>!g.quests.has(lower(key))).map(key=>{
   const {previous}=g.former(key)
   return <div key={key} className="alertNote">{key} · brak aktywnego ID
    {previous&&<> · {previous.mod.title} → {previous.value?.Name||'usunięto'}<small>{previous.path}</small></>}
    Nie sprawdzono skutku w silniku.</div>
  })}
  <details><summary>Pola zadania</summary><pre>{JSON.stringify(q,null,2)}</pre></details>
  <details><summary>Rozmowy i warunki · {related.size}</summary>
   {Array.from(related,i=>{
    const row=g.infos.get(lower(i.Name))
    return <details key={i.Name}><summary>{i.Name} · {row.mod?.title||'Podstawa gry'}</summary>
     <small>{row.path}</small><pre>{JSON.stringify(i,null,2)}</pre></details>
   })}
  </details>
  <details><summary>Pliki świata</summary>{entry.targets.map(t=><div key={t}>{t} · {g.label(t)}
   {g.world.places.get(t)?.map(row=><small key={row.path}>{row.mod?.title||'Podstawa gry'} · {row.path}</small>)}</div>)}</details>
  <h3>Historia zmian · {entry.mods.size} modów</h3>
  <Changes entry={entry} g={g}/>
 </>
}

function Walkthrough({entry,g,onMods}){
 const {id,q,phases:p}=entry
 const [technical,showTechnical]=React.useState(false)
 const route=hamlarRoute(entry,g)
 const kan=kanRoute(entry,g)
 const before=split(q.FinishedQuests).filter(key=>!route||lower(key)!=='ardea_revolution')
 const next=g.unlocks.get(id)||[]
 const start=regular([...p.unlock,...p.start])
 const finish=regular(p.finish)
 const choices=route||kan?[]:decisions(entry,g)
 const compared=new Set(choices.flat())
 const danger=regular(p.risk).filter(i=>!compared.has(i)&&liveActions(i).some(([cmd,,,arg])=>
  ['failquest','closequest'].includes(cmd)&&lower(arg)===id))
 const rewards=rewardsAfter(entry)
 const after=regular(p.after).filter(i=>!system(i)&&g.cue(i)&&!rewards.includes(i))
 const actors=Array.from(new Set([...start,...finish].filter(i=>!system(i)).map(i=>g.label(i.Owner)).filter(Boolean)))
 const timed=timeLimit(q)
 return <div className="guideBody">
  <div role="article" className="walk">
   <div className="crumb">{entry.region} <span> / </span> {entry.place} <span> / </span> {types[Number(q.Type)]||'Zadanie'}</div>
   <h1>{entry.title}</h1>
   {entry.variant&&<p className="variant">{entry.variant}</p>}
   {questPoints(g,q).length>0&&<p><a href={'#mapa/zadanie='+encodeURIComponent(id)}>Pokaż cele zadania na mapie →</a></p>}
   {entry.noTitle&&<p className="alertNote">To tytuł zastępczy. Wpis może nie pojawić się w dzienniku.</p>}
   {entry.ambiguous&&<p className="alertNote">Znaleziono różne wersje zadania lub rozmowy. Porównaj opis z dziennikiem.</p>}
   {before.length>0&&<div className="required"><small>Wcześniejsze zadania</small>{before.map(key=><div key={key}><Link g={g} id={key}/></div>)}</div>}
   {!kan&&timed&&<p className="alertNote">Limit czasu · {timed}</p>}
   {!kan&&danger.length>0&&<Risks rows={danger} entry={entry} g={g}/>}
   {kan?<KanSteps g={g} route={kan}/>:route?<HamlarSteps g={g} route={route}/>:<Steps entry={entry} g={g} start={start} finish={finish} compared={compared}/>}
   <Choices entry={entry} g={g} groups={choices}/>
   {rewards.length>0&&<section><h2>Po ukończeniu</h2>
    <p>{route&&rewards.some(i=>i.Owner==='Hamlar')?'Wróć do Hamlara w Ardei po dodatkową nagrodę.':'W tych rozmowach możesz otrzymać dodatkową nagrodę.'}</p>
    <Conversations g={g} id={id} rows={rewards}/></section>}
   {after.length>0&&<details><summary>Inne rozmowy po ukończeniu · {after.length}</summary>
    <Conversations g={g} id={id} rows={after}/></details>}
   <Places entry={entry} g={g}/>
   {next.length>0&&<section><h2>Kolejne zadania</h2>{next.map(key=><div key={key}>↳ <Link id={key} g={g}/></div>)}</section>}
   <a className="secondary reportError" href={discord} target="_blank" rel="noopener noreferrer">
    Widzisz błąd? Zgłoś na Discordzie <span aria-hidden="true">↗</span>
   </a>
   <div className="footnote">Opis na podstawie plików gry i wybranych modów. Przebiegu nie sprawdzono w grze.
    <details className="technical" onToggle={e=>showTechnical(e.currentTarget.open)}>
     <summary>Dane techniczne dla modderów</summary>
     {technical&&<Technical entry={entry} g={g}/>}
    </details>
   </div>
  </div>
  <aside className="facts">
   <div className="reward"><small>Nagroda zadania</small><strong>{q.ExperiencePoints||'0'} <em>PD</em></strong>
    {!!Number(q.EnclaveSuccessAmount)&&<div>{signed(q.EnclaveSuccessAmount)} · {groups[q.EnclaveSuccess]||g.label(q.EnclaveSuccess)||'Reputacja lokalna'}</div>}
    {!!Number(q.PoliticalSuccessAmount)&&factions[q.PoliticalSuccess]&&<div>{signed(q.PoliticalSuccessAmount)} · {factions[q.PoliticalSuccess]}</div>}
    {!!Number(q.AttribSuccessAmount)&&<div>{signed(q.AttribSuccessAmount)} · {attributes[q.AttribSuccess]||'Premia do cechy'}</div>}
   </div>
   <h3>Postacie</h3><p>{actors.join(' · ')||'Brak ustalonego rozmówcy'}</p>
   <h3>Wersja zadania</h3><p>{entry.source?.title||'Podstawa gry'}</p>
   <Impact entry={entry} g={g} start={start} route={route}/>
   <button className="secondary" onClick={onMods}>Zmień zestaw modów</button>
  </aside>
 </div>
}

export default React.memo(Walkthrough)
