import {worldIndex} from './world.mjs'

export const lower=s=>(s||'').trim().toLowerCase()
export const split=s=>(s||'').split(';').map(x=>x.trim()).filter(Boolean)
export const norm=s=>lower(s).normalize('NFD').replace(/\p{Diacritic}/gu,'').replaceAll('ł','l')

export function questMatcher(titleQuery,detailQuery){
 const title=norm(titleQuery)
 const words=norm(detailQuery).split(/\s+/).filter(Boolean)
 return row=>(!title||(row.normalTitle??norm(row.title)).includes(title))&&words.every(word=>row.search.includes(word))
}

const actions=new Set(['runquest','openquest','succeedquest','closequest','failquest','addquestlog'])
export const refs=i=>i?[...new Set([lower(i.Quest),...(i.actions||[]).filter(a=>actions.has(a[0])).map(a=>lower(a[3]))].filter(Boolean))]:[]
const names={Ardea:'Ardea',KapDun:'Cape Dun',Vangard:'Vengard',Hammerclan:'Klan Młota',Fireclan:'Klan Ognia',
 Wolfclan:'Klan Wilka',MoraSul:'Mora Sul',BenErai:'Ben Erai',BenSala:'Ben Sala',Isthar:'Ishtar',
 Innos_Monastery:'Klasztor Innosa',Outdoor:'Bezdroża',KDW_Camp:'Obóz',Vier_Freunde:'Czterej przyjaciele',
 Monastery:'Klasztor',Enclave_Lago:'Lago',AlShedim:'Al Shedim',MoraSulTemple:'Świątynia Mora Sul'}
const aliases={wutras2:'wutras',mufassa2:'mufassa',zombie_assfallen_04:'zombie_assfallen',kapotthcow:'cow',
 it_meat_dragon_fried:'it_meat_dragon_roasted',
 item_orecup:'it_cuphuge_ore',potion_icedragonblood:'it_dragon_bloodice',body_druid_deer:'body_druiddeer',
 potion_manaextract:'it_potion_mana_extract',sword_1h_firecupsword:'it_1h_sword_firecup',sword_2h_firecupsword:'it_2h_sword_firecup',
 seagull_skyflock:'seagull',it_abbas_artefakt:'it_artefact_abbas',potion_firedragonblood:'it_dragon_bloodfire',
 letter_victim:'it_victim_letter',letter_traitorreport:'it_traitorreport_letter'}
// Opisy celów pozbawionych własnego podpisu w tabeli tekstów gry.
const descriptions={nrd_bigmine:'Kopalnia w Nordmarze',monterabanditsenclave:'Obóz bandytów koło Montery',
 it_spider_mandibles:'Żuwaczki pająka',it_ring_elem:'Pierścień żywiołów',
 item_goldcup:'Złoty puchar',key_kan:'Klucz Kana',it_scroll_ramonteleport:'Zwój teleportacji Ramona',
 it_scroll_ramonteleportfake:'Fałszywy zwój teleportacji Ramona',
 it_delazarreport:'Raport dla Delazara',it_helmet_crownlares:'Korona z zadania Laresa',body_xardas_player:'Strój Xardasa',
 monasterybook_tester:'Księga w klasztorze',monasterybooik_tester:'Księga w klasztorze',
 hoshtestenclave:'Osada testowa',driveaway:'Postać testowa',hoshi_queststatus:'Kontrola stanu zadania',
 vangardbarrierenclave:'Oblężenie Vengardu',kurtbanditsenclave:'Obóz bandytów Kurta',anogcampenclave:'Obóz Anoga',
 navzone_alshedim:'Al Shedim',morasul_zone:'Mora Sul',varant_passarea:'Przełęcz do Varantu',
 faring_arena_village:'Arena w wiosce Faring',faring_arena_city:'Arena w zamku Faring',arena_lago:'Arena w Lago'}
export const attributes={ALC:'Alchemia',DEX:'Zdolności łowieckie',INT:'Prastara wiedza',LP:'Punkty nauki',
 HP:'Zdrowie',MP:'Mana',SP:'Wytrzymałość',
 SMT:'Kowalstwo',STR:'Siła',THF:'Zdolności złodziejskie',PROT_BLADE:'Ochrona przed ostrzami',
 PROT_IMPACT:'Ochrona przed uderzeniami',PROT_LIGHTNING:'Ochrona przed błyskawicami',
 PROT_FIRE:'Ochrona przed ogniem',PROT_MISSILE:'Ochrona przed pociskami',PROT_ICE:'Ochrona przed lodem'}
export const factions={1:'Orkowie',2:'Nordmar',3:'Buntownicy',4:'Gońcy leśni',5:'Asasyni',6:'Koczownicy',9:'Piraci'}
export const groups={Orc:'Orkowie',Ass:'Asasyni',Nom:'Koczownicy',Pir:'Piraci',Reb:'Buntownicy',Nrd:'Nordmar',VarantRaidersFraction:'Najeźdźcy z Varantu'}
export const regular=rows=>rows.filter(i=>lower(i.Owner)!=='sh'&&!lower(i.Name).startsWith('storyhelper'))
export const system=i=>!i.Owner||['world_mcp','pc_hero','player'].includes(lower(i.Owner))
export function area(q){
 const [zone,place]=(q.Folder||'').split('/')
 const region=({Hauptstory:'Wątek główny',World:'Świat',PC_Hero:'Bohater',TestQuests:'Testowe'})[zone]||zone||'Inne'
 const key=place?.replace(/_(City|Outdoor|Farms)$/,'')
 return {region,place:names[key]||key||region}
}

export function selection(data,ids,complete=true){
 const byId=new Map(data.mods.map(m=>[lower(m.id),m]))
 const selected=new Set(),issues=new Set(),pending=new Set()
 const wanted=new Set(ids.map(lower))
 function add(key){
  const mod=byId.get(lower(key))
  if(!mod){issues.add('Nieznany mod · '+key);return}
  if(selected.has(mod))return
  if(pending.has(mod)){issues.add('Cykl zależności · '+mod.title);return}
  pending.add(mod)
  for(const dep of mod.deps){
   if(complete||wanted.has(lower(dep)))add(dep)
   else issues.add(mod.title+' wymaga dodatku · '+dep)
  }
  pending.delete(mod)
  selected.add(mod)
 }
 ids.forEach(add)
 // The installer filters the directory listing, regardless of click or preset order.
 const order=data.mods.filter(m=>selected.has(m))
 for(const mod of order){
  for(const id of mod.conflicts){
   const other=byId.get(lower(id))
   if(selected.has(other))issues.add('Konflikt · '+[mod.title,other.title].sort().join(' × '))
  }
 }
 return {order,issues:[...issues]}
}

function add(map,key,value){
 if(!key)return
 if(!map.has(key))map.set(key,[])
 map.get(key).push(value)
}
function differences(a,b){
 if(!a||!b)return Object.keys(a||b||{})
 return [...new Set([...Object.keys(a),...Object.keys(b)])]
  .filter(k=>a[k]!==b[k]&&(typeof a[k]!=='object'||JSON.stringify(a[k])!==JSON.stringify(b[k])))
}
export function liveActions(i){
 const actions=i.actions||[]
 const end=actions.findIndex(a=>a[0]==='end')
 return end<0?actions:actions.slice(0,end)
}
export function phase(id,i){
 const cmd=liveActions(i).filter(a=>lower(a[3])===id).map(a=>a[0])
 const condition=lower(i.Quest)===id?i.ConditionType:''
 if(cmd.includes('failquest')||cmd.includes('closequest'))return 'risk'
 if(cmd.includes('succeedquest')||condition==='8')return 'finish'
 if(cmd.includes('runquest')||condition==='6')return 'start'
 if(condition==='10')return 'after'
 if(cmd.includes('openquest'))return 'unlock'
 return 'during'
}

export function layersFor(data,order,alternative){
 const layers=[[data.base,null]]
 if(alternative)layers.push([data.alt,null])
 for(const mod of order)layers.push([mod.normal,mod])
 if(alternative)for(const mod of order)layers.push([mod.alt,mod])
 return layers
}

export function guide(data,ids,alternative=false,preset){
 const {order,issues}=selection(data,ids,preset===undefined)
 // Sefaris appends the chosen preset archives, then its direct parent's archives.
 if(order.length&&preset)for(const name of [preset,data.parents?.[preset]]){
  if(name&&Object.hasOwn(data.presetFiles||{},name))order.push(data.presetFiles[name])
 }
 const files={q:new Map(),i:new Map()},txt=new Map(),lines=new Map()
 const history=[],lineChanges=new Map(),topicChanges=new Map(),oldTitles=new Map()
 function layer(block,mod){
  for(const kind of ['q','i']){
   const map=files[kind]
   for(const [path,value] of Object.entries(block[kind])){
    const old=map.get(path)?.data
    if(mod&&(old||value)){
     const fields=differences(old,value)
     if(fields.length)history.push({mod,kind,old,value,fields,path})
    }
    if(value)map.set(path,{data:value,mod,path})
    else map.delete(path)
   }
  }
  for(const [k,v] of Object.entries(block.t)){
   if(mod&&txt.get(k)!==v){
    add(topicChanges,k,mod)
    if(txt.has(k))add(oldTitles,k,txt.get(k))
   }
   txt.set(k,v)
  }
  for(const [k,v] of Object.entries(block.lines)){
   if(mod&&lines.get(k)!==v)add(lineChanges,k,mod)
   lines.set(k,v)
  }
 }
 const layers=layersFor(data,order,alternative)
 for(const [block,mod] of layers)layer(block,mod)
 const world=worldIndex(layers)
 const duplicates=new Set()
 function index(map){
  const result=new Map()
  for(const entry of map.values()){
   const key=lower(entry.data.Name)
   if(result.has(key)&&!duplicates.has(key)){issues.push('Powtórzone ID · '+entry.data.Name);duplicates.add(key)}
   result.set(key,entry)
  }
  return result
 }
 const quests=index(files.q),infos=index(files.i)
 const byQuest=new Map(),events=new Map(),gifts=new Map(),changes=new Map(),unlocks=new Map()
 for(const [id,entry] of infos){
  const i=entry.data
  for(const q of refs(i))add(byQuest,q,i)
  for(const action of i.actions||[]){
   const [cmd,,,arg,amount]=action
   // The dependency index tracks all references, including those after a dialogue ends.
   if(cmd==='setgameevent')add(events,lower(arg),i)
   if(reward(action)==='item')add(gifts,lower(arg),{info:i,amount})
  }
 }
 // Trace changes through parents and flag setters as well as direct quest references.
 const related=new Map()
 for(const [key,dialogs] of byQuest){
  const seen=new Set()
  function visit(i,depth){
   if(!i||seen.has(i))return
   seen.add(i)
   const id=lower(i.Name)
   add(related,id,key)
   const translations=new Set((i.lines||[]).flatMap(line=>lineChanges.get(line)||[]))
   for(const mod of translations)add(changes,key,{mod,kind:'text',name:i.Name})
   if(depth===0)return
   visit(infos.get(lower(i.Parent))?.data,depth-1)
   for(const flag of split(i.CondPlayerKnows)){
    for(const source of events.get(lower(flag))||[])visit(source,depth-1)
   }
  }
  for(const i of dialogs)visit(i,2)
 }
 for(const change of history){
  const targets=new Set()
  for(const rec of [change.old,change.value]){
   if(!rec)continue
   if(change.kind==='q')targets.add(lower(rec.Name))
   else{
    for(const q of refs(rec))targets.add(q)
    for(const q of related.get(lower(rec.Name))||[])targets.add(q)
   }
  }
  for(const key of targets)add(changes,key,change)
 }
 const readable=value=>value&&!['-','---','P'].includes(value)&&!value.includes('_')?value:''
 const cue=i=>readable(txt.get(i?.cue))
 const label=id=>{
  if(names[id])return names[id]
  const key=lower(id)
  const text=readable(txt.get('fo_'+key))||
   (/^(perk|spl|potion|recipe|key|map)_/.test(key)&&readable(txt.get('fo_it_'+key)))||
   (key.startsWith('item_')&&(readable(txt.get('fo_it_ltm_'+key.slice(5)))||readable(txt.get('fo_it_'+key.slice(5)))))||
   (key.startsWith('spl_')&&readable(txt.get('fo_it_spell_'+(key==='spl_ogre_warrior'?'summon_ogre_warrior':key.slice(4)))))||
   (key.startsWith('spl_')&&readable(txt.get('fo_it_scroll_'+key.slice(4).replace(/(_scrolls?|_free|_02)+$/,''))))||
   (aliases[key]&&readable(txt.get('fo_'+aliases[key])))
  if(text)return text
  if(descriptions[key])return descriptions[key]
  if(/^nrd_orccamp_[1-5]$/.test(key))return 'Obóz orków w Nordmarze · '+key.at(-1)
  // TotalRebalance names this skill only in its crafting menu.
  if(key==='perk_firebolt')return cue(infos.get('tr_firebolts_parent')?.data).replace(/\.$/,'')
  return /^[A-ZĄĆĘŁŃÓŚŻŹ][a-ząćęłńóśżź]+$/.test(id||'')?id:''
 }
 function topic(q){return readable(txt.get(lower(q?.LogTopic)))}
 function former(id){
  const previous=changes.get(lower(id))?.findLast(c=>c.kind==='q'&&lower(c.old?.Name)===lower(id))
  const fallback=topic(previous?.old)||readable(oldTitles.get(lower(previous?.old.LogTopic))?.findLast(readable))
  // A file can be reused for a different quest. Only link to a replacement with matching goals.
  const candidate=previous?.value
  const replacement=quests.get(lower(candidate?.Name))?.data
  const reused=changes.get(lower(candidate?.Name))?.some(c=>c.kind==='q'&&lower(c.old?.Name)===lower(candidate.Name)&&c.old.LogTopic!==previous.old.LogTopic)
  const same=replacement&&!reused&&!duplicates.has(lower(candidate.Name))&&previous.old.LogTopic&&['LogTopic','Type','DeliveryEntities','DestinationEntity'].every(
    k=>lower(replacement[k])===lower(previous.old[k]))
  return {title:fallback,link:same?lower(candidate.Name):'',previous}
 }
 const title=id=>{
  const q=quests.get(lower(id))?.data
  if(!q)return former(id).title||'Wcześniejsze zadanie'
  if(topic(q))return topic(q)
  const targets=split(q.DeliveryEntities).map(label).filter(Boolean)
  const first=(byQuest.get(lower(id))||[]).find(i=>!['world_mcp','sh','pc_hero'].includes(lower(i.Owner))&&label(i.Owner))
  const bonus=q.Name.match(/^RD_Bonus_(ALC|DEX|INT|LP|SMT|STR)_0*(\d+)$/i)
  if(bonus)return attributes[bonus[1].toUpperCase()]+' +'+bonus[2]
  const prefix=({'0':'Dostawa','1':'Rozmowa','2':'Polowanie','3':'Pojedynek','5':'Arena','6':'Eskorta','7':'Wyprawa','8':'Podróż','11':'Skrzynia','12':'Pojedynek','13':label(q.SpellName)})[q.Type]||'Zadanie'
  const amount=Number(split(q.DeliveryAmounts)[0])
  const subject=targets.length?(amount>1?amount+' × ':'')+targets[0]:label(first?.Owner)||area(q).place
  const destination=!player(q.DestinationEntity)&&label(q.DestinationEntity)
  if(destination&&['0','7','11'].includes(q.Type)&&destination!==subject){
   return q.Type==='11'?destination+' · '+subject:prefix+' · '+subject+' → '+destination
  }
  return prefix+' · '+subject
 }
 const all=[],sameTitle=new Map()
 for(const [id,entry] of quests){
  const q=entry.data
  for(const mod of topicChanges.get(lower(q.LogTopic))||[])add(changes,id,{kind:'title',mod,name:q.Name})
  const dialogs=(byQuest.get(id)||[]).sort((a,b)=>Number(a.SortID||0)-Number(b.SortID||0))
  const phases={start:[],finish:[],risk:[],unlock:[],during:[],after:[]}
  for(const info of dialogs)phases[phase(id,info)].push(info)
  const {region,place}=area(q)
  const targets=Array.from(new Set([q.DestinationEntity,...split(q.DeliveryEntities),
   ...dialogs.flatMap(i=>[i.Owner,...split(i.CondItems)])].map(lower).filter(k=>k&&k!=='world_mcp'&&k!=='pc_hero')))
  for(const key of targets){
   for(const c of world.changes.get(key)||[])add(changes,id,c)
   for(const mod of topicChanges.get('fo_'+key)||[])add(changes,id,{kind:'text',name:key,mod})
  }
  const rows=changes.get(id)||[]
  const mods=new Set(rows.map(h=>h.mod.id))
  const scripts=new Set(rows.filter(h=>h.kind==='q'||h.kind==='i').map(h=>h.mod.id))
  const conversations=new Set()
  for(const i of regular(dialogs)){
   if(system(i))continue
   conversations.add(i)
   for(const group of conversationContext({infos,events,cue,label},i).steps){
    for(const prior of group)conversations.add(prior)
   }
  }
  const lines=Array.from(conversations)
  const entities=[...split(q.SpellName),...split(q.DestinationEntity),...split(q.DeliveryEntities),...lines.flatMap(i=>[
   i.Owner,...split(i.CondItems),...split(i.CondWearsItem),...split(i.CondHasSkill),...split(i.CondSecondaryNPC)
  ])]
  const previousTitles=(rows.filter(c=>c.kind==='q'&&lower(c.old?.Name)===id).map(c=>c.old).concat(q))
    .flatMap(v=>[topic(v),...(oldTitles.get(lower(v.LogTopic))||[])])
  const displayTitle=title(id)
  const search=norm([id,displayTitle,place,region,...entities,...entities.map(label),...previousTitles,...mods,
   ...lines.map(cue),...lines.map(i=>i.Name),...new Set(rows.map(c=>c.mod.title))].join(' '))
  for(const prior of split(q.FinishedQuests))add(unlocks,lower(prior),id)
  const quest={id,q,region,place,phases,mods,scripts,search,title:displayTitle,normalTitle:norm(displayTitle),dialogs,source:entry.mod,targets,
    noTitle:!topic(q),ambiguous:duplicates.has(id)||dialogs.some(i=>duplicates.has(lower(i.Name)))}
  entry.quest=quest
  all.push(quest)
  add(sameTitle,place+'|'+displayTitle,quest)
 }
 for(const group of sameTitle.values()){
  if(group.length<2)continue
  const targets=group.map(({q})=>split(q.DeliveryEntities).map(label).filter(Boolean).join(', '))
  const distinct=new Set(targets).size>1
  group.forEach((entry,n)=>{
   const {q}=entry
   const clue=distinct?targets[n]:timeLimit(q)||(/_scrolls?$/i.test(q.SpellName)?'Zwój':'')
   entry.variant=['Wpis '+(n+1)+' z '+group.length,clue].filter(Boolean).join(' · ')
  })
 }
 const collator=new Intl.Collator('pl')
 all.sort((a,b)=>collator.compare(a.title,b.title))
 const removed=[...changes].filter(([id,rows])=>!quests.has(id)&&rows.some(c=>c.kind==='q'&&lower(c.old?.Name)===id))
 return {all,quests,infos,order,issues,events,gifts,changes,unlocks,txt,title,label,cue,removed,world,former}
}

export function sources(g,i,flag){
 return regular(g.events.get(lower(flag))||[]).filter(o=>o!==i&&!system(o)&&g.label(o.Owner))
}

// A parent without a player line often represents an NPC greeting triggered by another quest.
export function conversationContext(g,i){
 const parent=g.infos.get(lower(i.Parent))?.data
 const steps=[]
 let uncertain=!!i.Parent&&!parent
 function addConditions(row){
  for(const flag of split(row.CondPlayerKnows)){
   const choices=sources(g,row,flag).filter(o=>g.cue(o))
   if(!choices.length){uncertain=true;continue}
   const distinct=new Map(choices.map(o=>[JSON.stringify([o.Owner,g.cue(o),o.Quest]),o]))
   steps.push(Array.from(distinct.values()))
  }
 }
 if(parent){
  addConditions(parent)
  if(!system(parent)&&g.cue(parent))steps.push([parent])
 }
 addConditions(i)
 return {steps,uncertain}
}

export function unresolvedStart(g,i){
 return split(i.CondPlayerKnows).some(flag=>!g.events.has(lower(flag)))
}

export const player=name=>['pc_hero','player'].includes(lower(name))
export const counters={it_report_alchemists_am:'alchemicy',it_report_blacksmiths_am:'kowale',it_report_thieves_am:'złodzieje'}
export function reward([cmd,src,dst,arg]){
 if(cmd==='givexp'&&Number(arg)>0)return 'xp'
 if(counters[lower(arg)])return
 if((cmd==='give'&&player(dst))||(['create','grant'].includes(cmd)&&player(src)))return 'item'
}
export function rewardsAfter(entry){
 return regular(entry.phases.after).filter(i=>{
  if(system(i))return false
  for(const action of i.actions||[]){
   if(action[0]==='end')break
   if(reward(action))return true
  }
  return false
 })
}

export function timeLimit(q){
 const {RunningTimeYears:y,RunningTimeDays:d,RunningTimeHours:h}=q
 const years=y>0&&y+' '+({one:'rok',few:'lata',many:'lat'}[new Intl.PluralRules('pl').select(Number(y))]||'lat')
 return [years,d>0&&d+(Number(d)===1?' dzień':' dni'),h>0&&h+' godz.'].filter(Boolean).join(' ')
}

export function kanRoute(entry,g){
 if(entry.id!=='kan_report_tribute'||entry.ambiguous||lower(entry.q.DeliveryEntities)!=='kan')return
 const {RunningTimeYears,RunningTimeDays,RunningTimeHours}=entry.q
 if(Number(RunningTimeDays)!==1||Number(RunningTimeYears)||Number(RunningTimeHours))return
 const {start,during,finish,risk}=entry.phases
 const guards=start.filter(i=>['Gnar','Gorok'].includes(i.Owner))
 const audience=start.find(i=>i.Name==='Faring_City_Kan_01')
 const pay=during.find(i=>i.Parent===audience?.Name&&Number(i.GoldCost)>0)
 const delay=during.find(i=>i.Parent===audience?.Name&&i.Name==='Faring_City_Kan_01B')
 const fight=i=>i.actions?.some(([cmd,who])=>cmd==='startrevolution'&&who==='Kan')
 if(!audience?.CondReputAmount||start.length!==3||new Set(guards.map(i=>i.Owner)).size!==2||!g.cue(guards[0])||
    !guards.every(i=>g.cue(i)===g.cue(guards[0])&&lower(g.infos.get(lower(i.Parent))?.data.Quest)==='kerth_freenordmar')||
    !start.every(i=>i.CondReputGroup==='Orc'&&i.CondReputRelation==='MIN'&&i.CondReputAmount===audience.CondReputAmount)||
    !pay||!delay||!g.cue(pay)||!g.cue(delay)||!fight(delay)||!finish.some(i=>i.Parent===pay.Name)||
    !['Gnar','Gorok','Kan'].every(owner=>risk.some(i=>i.Owner===owner))||
    !risk.every(i=>i.ConditionType==='4'&&lower(i.Quest)===entry.id&&fight(i)&&!g.cue(i)))return
 const spell=g.quests.get('kan_spellcast_tribute')?.data
 const charm=spell?.SpellName==='Spl_Charm'&&spell.DeliveryEntities==='Kan'&&
  guards.every(i=>i.actions?.some(([cmd,,,arg])=>cmd==='runquest'&&arg===spell.Name))&&
  finish.some(i=>i.Quest===spell.Name&&i.ConditionType==='10'&&i.actions?.some(([cmd,,,arg])=>cmd==='succeedquest'&&lower(arg)===entry.id))
 return {ask:g.cue(guards[0]),reputation:audience.CondReputAmount,gold:Number(pay.GoldCost).toLocaleString('pl-PL'),
  pay:g.cue(pay),delay:g.cue(delay),spell:charm&&g.label(spell.SpellName)}
}

export function hamlarRoute(entry,g){
 if(entry.id!=='hamlar_gotoreddock'||entry.ambiguous||entry.q.Type!=='1'||
    lower(entry.q.DeliveryEntities)!=='javier'||regular(entry.phases.unlock).length)return
 const {start,during,finish}=entry.phases
 const find=(rows,name,owner)=>rows.find(i=>lower(i.Name)===name&&lower(i.Owner)===owner)
 const hamlar=find(start,'filler936','hamlar')
 const javier=find(finish,'filler938','javier')
 if(!hamlar||!javier||!g.cue(hamlar)||!g.cue(javier))return
 const prior=(i,owner)=>split(i?.CondPlayerKnows).flatMap(flag=>sources(g,i,flag))
  .find(o=>lower(o.Owner)===owner&&g.cue(o))
 const reddock=prior(hamlar,'hamlar')
 if(!reddock||!norm(g.cue(reddock)).includes('reddock'))return
 const tristan=find(start,'world_tristan_02','npc_tristan')
 const defence=prior(tristan,'hamlar')
 const alternative=tristan&&defence&&g.cue(tristan)?tristan:null
 if(regular(start).some(i=>i!==hamlar&&i!==alternative)||regular(finish).some(i=>i!==javier))return
 return {hamlar,javier,reddock,gelford:find(during,'filler937','gelford'),tristan:alternative,defence}
}
