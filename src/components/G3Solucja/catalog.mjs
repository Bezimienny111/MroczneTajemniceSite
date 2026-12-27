import {area,attributes,liveActions,lower,norm,player,regular,reward,split,system} from './guide.mjs'
export {liveActions} from './guide.mjs'

const craft={3:'Kowalstwo',5:'Alchemia',7:'Gotowanie'}
const shrines={g3_object_interact_innos_statue_01:'Chram Innosa',g3_object_interact_beliar_statue_01:'Chram Beliara'}
const sortByName=(a,b)=>a.name.localeCompare(b.name,'pl')
const unique=values=>[...new Set(values.filter(Boolean))]
export const locations=i=>{
 const {region,place}=area(i)
 if(!['Nordmar','Myrtana','Varant'].includes(region)||place===region)return ''
 return ({Wolfsclan:'Klan Wilka',MoraSul_Temple:'Świątynia Mora Sul',AlShedim_Temple:'Świątynia Al Shedim',
  Oase_Hurit:'Oaza Hurita',Adanos_Gate:'Brama Adanosa'})[place]||(!place.includes('_')?place:'')
}
export function serviceOwner(i,src){
 return ['npc','owner'].includes(lower(src))?i.Owner:src
}

export function dialogSources(g,id){
 const groups=new Map()
 for(const i of regular((g.gifts.get(id)||[]).map(row=>row.info))){
  const name=g.label(i.Owner)
  if(system(i)||!name||!liveActions(i).some(a=>reward(a)==='item'&&lower(a[3])===id))continue
  const cue=i.InfoType==='3'?g.cue(i):''
  const cost=Number(i.GoldCost)||0
  const key=JSON.stringify([cue,cost])
  if(!groups.has(key))groups.set(key,{cue,cost,owners:new Set()})
  const place=locations(i)||g.people.get(lower(i.Owner))?.place
  groups.get(key).owners.add(place?name+' ('+place+')':name)
 }
 return Array.from(groups.values())
}

// Only sibling replies in a single conversation are comparable. Flags can hide individual replies.
export function decisions(entry,g){
 const groups=new Map()
 for(const i of regular(entry.dialogs)){
  if(i.InfoType!=='3'||system(i)||!g.cue(i)||!i.Parent)continue
  const key=lower(i.Owner)+'/'+lower(i.Parent)
  if(!groups.has(key))groups.set(key,[])
  groups.get(key).push(i)
 }
 return [...groups.values()].filter(rows=>{
  if(new Set(rows.map(g.cue)).size<2)return false
  if(!rows.every(i=>outcome(i,entry.id)))return false
  const results=rows.map(i=>JSON.stringify([outcome(i,entry.id),Number(i.GoldCost)||0,
   liveActions(i).filter(a=>reward(a)||['failquest','closequest','modreputenc','modreputpol'].includes(a[0])||
    (['give','erase'].includes(a[0])&&player(a[1])))]))
  return new Set(results).size>1
 })
}

export function outcome(i,id){
 const actions=liveActions(i)
 const effect=actions.find(([cmd,,,arg])=>['failquest','closequest','succeedquest'].includes(cmd)&&lower(arg)===id)
 if(effect)return {failquest:'Porażka',closequest:'Zamknięcie zadania',succeedquest:'Ukończenie zadania'}[effect[0]]
 if(lower(i.Quest)===id&&i.ConditionType==='8')return 'Po wykonaniu celu'
 if(actions.some(([cmd,,dst])=>cmd==='startrevolution'||(cmd==='attack'&&['player','pc_hero'].includes(lower(dst)))))return 'Walka'
 if(actions.some(([cmd])=>cmd==='givexp'||cmd==='give'||cmd==='erase'))return 'Wymiana lub nagroda'
 return ''
}

export function losses(i,id,g){
 const seen=new Set(),rows=[]
 for(const [cmd,,,arg] of liveActions(i)){
  const key=lower(arg)
  if(key===id||seen.has(key)||!['failquest','closequest'].includes(cmd))continue
  const entry=g.quests.get(key)?.quest
  if(!entry||entry.noTitle)continue
  seen.add(key)
  rows.push({entry,failed:cmd==='failquest'})
 }
 return rows
}

// A package can replace or remove a file, even when it contains a different object.
function templates(layers){
 const files=new Map(),origins=new Map(),records=new Map(),stores=new Map(),gear=new Map()
 for(const [block,mod] of layers){
  for(const [path,value] of Object.entries(block.stores||{})){
   if(value)stores.set(path,value)
   else stores.delete(path)
  }
  for(const [path,value] of Object.entries(block.offers||{})){
   if(value&&!Array.isArray(value[1])&&!origins.has(lower(value[0])))origins.set(lower(value[0]),mod)
   if(value)files.set(path,value)
   else files.delete(path)
  }
  for(const [source,dest] of [[block.recipes,records],[block.items,gear]])for(const [path,row] of Object.entries(source||{})){
   if(!row){dest.delete(path);continue}
   const id=lower(row.name)
   if(!origins.has(id))origins.set(id,mod)
   const prev=dest.get(path)
   if(!prev||JSON.stringify(prev.row)!==JSON.stringify(row))dest.set(path,{row,mod,origin:origins.get(id)})
  }
 }
 const ids=new Map(),stock=new Map(),pools=new Map(),poolVariants=new Map()
 // Some recipes reference the template header instead of the item instance.
 // Ignore ambiguous aliases and let a direct instance match take precedence.
 for(const [name,value,alias] of files.values())if(typeof value==='string'&&alias){
  ids.set(alias,ids.has(alias)&&ids.get(alias)!==name?null:name)
 }
 for(const [name,value,kind] of files.values()){
  if(!Array.isArray(value))ids.set(value,name)
  else if([4,5,8].includes(kind))stock.set(lower(name),value)
  else{
   const key=lower(name),prev=pools.get(key)
   if(prev){
    if(!poolVariants.has(key))poolVariants.set(key,new Set())
    for(const id of prev.value)poolVariants.get(key).add(id)
   }
   pools.set(key,{kind,value})
  }
 }
 return {ids,stock,records,origins,gear,pools,poolVariants,stores:new Map([...stores.values()].map(([key,sets,fixed,npc])=>[key,{sets,fixed,npc}]))}
}

function lootIndex(g,ids,pools){
 const groups=new Map()
 function add(key,label,coords){
  const id=lower(ids.get(key))
  if(!id)return
  if(!groups.has(id))groups.set(id,new Map())
  const rows=groups.get(id)
  if(!rows.has(label))rows.set(label,[])
  rows.get(label).push(coords)
 }
 for(const [owner,coords,npc,sets,fixed] of g.world.inventories){
  const name=g.label(owner)||(npc?'Nieznana postać':'Skrzynia')
  for(const key of fixed)add(key,'Ekwipunek · '+name,coords)
  for(const set of sets){
   const pool=pools.get(set)
   if(!pool)continue
   const {kind,value}=pool
   let label=npc?'Możliwy łup · '+name:'Możliwa zawartość · '+name
   if(npc&&[3,10].includes(kind))label='Możliwe wyposażenie · '+name
   if(npc&&kind===7)label='Kradzież kieszonkowa · '+name
   if(kind===1)label='Seria skrzyń · '+name
   for(const key of new Set(value))add(key,label,coords)
  }
 }
 return groups
}

// Only a world position is absolute. An lpos offset moves with its owner.
function worldPosition(value){
 const match=value.match(/(?:^|#)wposg?=([^#]+)/i)
 if(!match)return
 const parts=match[1].replace(/\/+$/,'').split('/')
 if(parts.length!==3||!parts.every(v=>v.trim()&&Number.isFinite(Number(v))))return
 return parts.map(Math.round)
}

function context(g,i){
 const quest=g.quests.get(lower(i.Quest))?.quest
 const owner=!system(i)&&g.label(i.Owner)
 const cue=i.InfoType==='3'&&g.cue(i)
 const needs=player(i.CondItemContainer)&&split(i.CondItems).map(g.label).filter(Boolean)
 return [quest&&'Zadanie „'+quest.title+'”',owner,cue&&'„'+cue+'”',needs?.length&&'Wymagany przedmiot · '+needs.join(', ')].filter(Boolean).join(' · ')
}

function scriptIndex(g,dialogs,points,{ids,pools,poolVariants,stores,stock},items,loot){
 const scripts=new Map(),templates=new Map(),enabled=new Map(),conditional=new Map(),appearances=new Map()
 function add(map,id,label,coords=[]){
  if(!id)return
  if(!map.has(id))map.set(id,new Map())
  const rows=map.get(id)
  if(!rows.has(label))rows.set(label,[])
  rows.get(label).push(...coords)
 }
 for(const i of dialogs){
  if(i.Folder==='TestQuests/')continue
  const spawned=new Map()
  for(const [cmd,src,,value,arg] of liveActions(i)){
   const id=lower(value)
   if(cmd==='setsectorstatus'&&lower(arg)==='true'){
    if(!enabled.has(id))enabled.set(id,new Set())
    enabled.get(id).add(context(g,i))
   }
   if(cmd==='spawn'){
    const point=worldPosition(arg)
    if(point)spawned.set(id,[point])
    const store=stores.get(id)
    if(point&&store?.npc)add(appearances,id,context(g,i)||'Miejsce pojawienia się',[point])
    if(!store&&!items.has(id)&&!id.includes('recipe'))continue
    const owner=lower(serviceOwner(i,src))
    const relative=/(?:^|#)lposg?=/i.test(arg)&&g.label(owner)
    const dead=relative&&lower(i.CondSecondaryNPC)===owner&&i.CondSecondaryNPCstates==='3'
    const coords=point?[point]:relative?points(owner):[]
    const where=relative?(dead?'Po pokonaniu · ':'W pobliżu · ')+relative:''
    const details=[where,context(g,i)].filter(Boolean).join(' · ')
    if(!details&&!coords.length)continue
    const suffix=details?' · '+details:''
    if(!store){
     add(scripts,id,relative?details:'Przedmiot pojawia się w świecie'+suffix,coords)
    }else{
     const name=g.label(id)||(store.npc?'Postać':'Skrytka')
     for(const key of store.fixed)add(scripts,lower(ids.get(key)),(store.npc?'Ekwipunek · ':'Zawartość · ')+name+suffix,coords)
     for(const set of store.sets)for(const key of new Set(pools.get(set)?.value)){
      const item=lower(ids.get(key))
      if(store.npc&&loot.has(item))continue
      add(scripts,item,(store.npc?'Możliwy łup · ':'Możliwa zawartość · ')+name+suffix,coords)
     }
    }
   }
   if(cmd==='wear'&&!player(src)&&items.has(id)&&items.get(id).category!=='Dokumenty i mapy'){
    const owner=lower(serviceOwner(i,src)),name=g.label(owner)
    if(name)add(scripts,id,['Wyposażenie · '+name,context(g,i)].filter(Boolean).join(' · '),spawned.get(owner)||points(owner))
   }
  }
 }
 for(const [owner,{sets,fixed,npc}] of stores){
  const name=g.label(owner)
  if(!name||name==='???')continue
  const label=npc?'Tylko w szablonie postaci · ':'Tylko w szablonie pojemnika · '
  for(const key of fixed)add(templates,lower(ids.get(key)),label+name)
  for(const set of sets){
   const trading=stock.get(set)
   for(const key of trading||pools.get(set)?.value||[])
    add(templates,lower(ids.get(key)),(trading?'Tylko w szablonie oferty · ':label)+name)
   // Different files may define the same pool. Never combine them into a guaranteed drop.
   for(const key of poolVariants.get(set)||[])if(!pools.get(set).value.includes(key))
    add(templates,lower(ids.get(key)),'Tylko w innym wariancie wyposażenia · '+name)
  }
 }
 // A disabled sector is relevant only when a live action can actually enable it.
 for(const {sectors,positions,chests,bags} of g.world.pending){
  const triggers=sectors.filter(k=>enabled.has(k))
  if(!triggers.length)continue
  const details=unique(triggers.flatMap(k=>[...enabled.get(k)])).join(' lub ')
  const label='Po odblokowaniu obszaru'+(details?' · '+details:'')
  for(const [id,coords] of Object.entries(positions)){
   if(points(id).length)continue
   add(conditional,id,label,coords)
   if(items.has(id)||id.includes('recipe'))add(scripts,id,label,coords)
  }
  for(const [key,name,coords] of chests||[])
   add(scripts,lower(ids.get(key)),label+' · '+(g.label(name)||'Skrzynia'),[coords])
  for(const [owner,coords,npc,sets,fixed] of bags||[]){
   const name=g.label(owner)||(npc?'Postać':'Skrzynia')
   for(const key of fixed)add(scripts,lower(ids.get(key)),label+' · Ekwipunek · '+name,[coords])
   for(const set of sets)for(const key of new Set(pools.get(set)?.value)){
    const item=lower(ids.get(key))
    if(!loot.has(item))add(scripts,item,label+(npc?' · Możliwy łup · ':' · Możliwa zawartość · ')+name,[coords])
   }
  }
 }
 return {scripts,templates,conditional,appearances}
}

const disciplines=[
 ['Walka',/^perk_(1h|axe|shield|staff_|orchunter|orcslayer|paladin|mastergladiator)/],
 ['Łucznictwo i łowiectwo',/^perk_(bow|crossbow|hunter|trophy|sneak|tameanimal)/],
 ['Magia',/^perk_(darkmage|druid|firemage|watermage|mastermage|learn|lightarmor|staffmagic|scrolls)/],
 ['Zaklęcia',/^spl_/],
 ['Kowalstwo i rzemiosło',/^perk_(smith|goldsmith|smelting|mining|sharpenblade|heavyarmor|.*arrow)/],
 ['Alchemia',/^perk_(potion|poisonblade)/],
 ['Złodziejstwo',/^perk_(pickpocket|lockpick|excuse|assassin|barter|knockout|masterthief)/],
 ['Sprawność i odporności',/^perk_(sprinter|resist|immune|acrobatic)/]
]
export function discipline(id){
 if(attributes[id])return 'Atrybuty'
 return disciplines.find(([,pattern])=>pattern.test(id))?.[0]||'Inne'
}

export const weapons={2:'Jednoręczna',3:'Dwuręczna',5:'Łuki',6:'Kusze',12:'Kostury',51:'Broń drzewcowa',52:'Topory i młoty'}
function itemCategory({category,use}){
 if(category===1)return weapons[use]?'Broń':'Amunicja'
 if(category===2)return ({9:'Tarcze',11:'Hełmy',13:'Amulety',14:'Pierścienie'})[use]||'Pancerze'
 if(category===4)return use===17?'Rośliny':[16,21,54].includes(use)?'Mikstury i napoje':'Żywność'
 if(category===6&&[30,41,50].includes(use))return 'Trofea'
 if(category===6&&use===45)return 'Klucze'
 return ({3:'Magia i zwoje',7:'Dokumenty i mapy'})[category]||'Inne'
}

export function weaponOrder({sort='name',attribute}){
 const descending=sort.startsWith('-')
 const field=descending?sort.slice(1):sort
 function value(row){
  if(field!=='requirement')return row[field]
  return row.needs.reduce((level,[tag,n])=>!attribute||tag===attribute?Math.max(level,n):level,0)
 }
 return (a,b)=>{
  const delta=field==='name'?sortByName(a,b):value(a)-value(b)
  return (descending?-delta:delta)||sortByName(a,b)
 }
}

export function fitsWeapon(row,filters){
 if(filters.type&&row.type!==filters.type)return false
 if(filters.damage&&(row.damage==null||row.damage<Number(filters.damage)))return false
 if(filters.skill==='none'?row.skills.length:filters.skill&&!row.skills.includes(filters.skill))return false
 if(filters.attribute==='none')return !row.needs.length
 if(filters.attribute&&!row.needs.some(([tag,amount])=>tag===filters.attribute&&
  (!filters.from||amount>=Number(filters.from))&&(!filters.to||amount<=Number(filters.to))))return false
 return row.needs.every(([tag,amount])=>!filters[tag]||amount<=Number(filters[tag]))
}

export function handbook(g){
 const assets=templates(g.world.layers)
 const {ids,stock,records,stores,origins,gear,pools}=assets
 const items=new Map(),lessons=new Map()
 for(const {row,origin,mod} of gear.values()){
  const id=lower(row.name),name=g.label(row.name)
  if(!name)continue
  const category=itemCategory(row),type=category==='Broń'?weapons[row.use]:''
  const source=origin?.title||'Podstawa gry',changed=mod&&origin!==mod?mod.title:''
  const skills=unique((row.skills||[]).map(k=>g.label(ids.get(k))))
  const grants=unique((row.grants||[]).map(k=>g.label(ids.get(k))))
  items.set(id,{...row,id,name,category,type,source,changed,skills,grants,needs:row.needs||[],
   search:norm([name,category,type,source,changed,...skills,...grants].join(' '))})
 }
 const loot=lootIndex(g,ids,pools)
 const people=new Map(),teachers=[],traders=[],recipes=[],candidates=[],chests=new Map(),carriers=new Map()
 for(const [key,name,coords] of g.world.containers){
  const id=lower(ids.get(key))
  if(!id)continue
  if(!chests.has(id))chests.set(id,[])
  chests.get(id).push({name:g.label(name)||'Skrzynia',coords})
 }
 function person(owner){
  const id=lower(owner)
  if(!people.has(id))people.set(id,{id,name:shrines[id]||g.label(owner),place:'',trade:[],teach:[],lessons:[],prices:[]})
  return people.get(id)
 }
 const dialogs=regular(Array.from(g.infos.values(),row=>row.data))
 for(const i of dialogs){
  if(!system(i)&&(!i.Owner.startsWith('G3_Object_')||shrines[lower(i.Owner)])&&i.Folder!=='TestQuests/'){
   const npc=person(i.Owner)
   npc.place||=locations(i)
   const lesson=i.TeachSkill||i.TeachAttrib
   if(lesson)npc.lessons.push(lesson)
   if(lesson&&Number(i.GoldCost)>0)npc.prices.push(i)
  }
  for(const [cmd,src,,value] of liveActions(i)){
   if(cmd==='grant'&&value){
    const owner=serviceOwner(i,src)
    if(!system({Owner:owner})&&g.label(owner)){
     const key=lower(value)
     if(!carriers.has(key))carriers.set(key,new Set())
     carriers.get(key).add(lower(owner))
    }
   }
   if(!['settradeenabled','setteachenabled'].includes(cmd)||lower(value)!=='true')continue
   const owner=serviceOwner(i,src)
   if(owner&&!system({Owner:owner}))person(owner)[cmd==='settradeenabled'?'trade':'teach'].push(i)
  }
 }
 const points=id=>(g.world.places.get(lower(id))||[]).filter(row=>!row.disabled).flatMap(row=>row.coords)
 const {scripts,templates:clues,conditional,appearances}=scriptIndex(g,dialogs,points,assets,items,loot)
 function equipment(id){
  const found=new Map()
  function collect(sets,fixed,template){
   function record(key,kind){
    const item=items.get(lower(ids.get(key)))
    if(!item||found.has(item.id))return
    found.set(item.id,{item,kind:template?'Tylko w szablonie':kind})
   }
   for(const key of fixed)record(key,'Ekwipunek')
   for(const set of sets){
    const pool=pools.get(set)
    if(!pool)continue
    const label=pool.kind===7?'Kradzież kieszonkowa':[3,10].includes(pool.kind)?'Możliwe wyposażenie':'Możliwy łup'
    for(const key of pool.value)record(key,label)
   }
  }
  for(const [owner,,npc,sets,fixed] of g.world.inventories)if(npc&&lower(owner)===id)collect(sets,fixed,false)
  const store=stores.get(id)
  if(store?.npc)collect(store.sets,store.fixed,true)
  return [...found.values()]
 }
 for(const npc of people.values()){
  const {id,name,place}=npc
  if(!name||id.includes('tester')||id.includes('queststatus')||(id.startsWith('g3_object_')&&!shrines[id]))continue
  const p=g.world.people.get(id)
  const coords=points(id)
  if(p&&coords.length===1&&place&&[lower(name),'npc_'+lower(name)].includes(id))
   candidates.push({id,name,place,point:coords[0]})
  if(!p&&g.world.places.has(id)&&!coords.length&&!conditional.has(id))continue
  function add(list,items,access,enabled){
   const labels=items.map(k=>k.name||k)
   list.push({id,name,place,items,access,enabled,search:norm([name,place,...labels,...access.map(g.cue)].join(' '))})
  }
  if(p?.trade||npc.trade.length){
   const resolveGoods=sets=>unique((sets||[]).flatMap(k=>stock.get(lower(k))||[]).map(k=>ids.get(k)))
   const goods=resolveGoods(p?.sets)
   npc.goods=new Set(goods.map(lower))
   const extra=resolveGoods(stores.get(id)?.sets).filter(k=>!npc.goods.has(lower(k)))
   npc.extra=new Set(extra.map(lower))
   const namedGoods=keys=>Array.from(keys,id=>({id,name:itemLabel(g,id)})).filter(r=>r.name).sort(sortByName)
   add(traders,namedGoods(npc.goods),npc.trade,p?.trade)
   const trader=traders.at(-1)
   trader.extra=namedGoods(npc.extra)
   trader.search+=' '+norm(trader.extra.map(r=>r.name).join(' '))
  }
  if(p?.teach||npc.teach.length||npc.lessons.length){
   const values=unique([...(p?.stats||[]),...(p?.skills||[]).map(k=>ids.get(k)),...npc.lessons])
   const taught=unique(values.map(key=>{
    const id=attributes[key]?key:lower(key)
    const name=attributes[id]||g.label(key)
    if(!name)return
    if(!lessons.has(id))lessons.set(id,{id,name,category:discipline(id),source:origins.get(id)?.title})
    return lessons.get(id)
   })).sort(sortByName)
   add(teachers,unique(taught.map(s=>s.name)),npc.teach,p?.teach)
   const teacher=teachers.at(-1)
   teacher.lessons=taught
   teacher.shrine=!!shrines[id]
   teacher.prices=npc.prices
   teacher.search+=' '+norm(taught.map(s=>s.category+' '+(s.source||'')).join(' '))
  }
 }
 const item=key=>{
  const id=lower(ids.get(key))
  return id?{id,name:g.label(id)}:{id:'',name:'',reference:key}
 }
 // A travelling NPC can belong to a dialogue folder far from the placed character.
 const anchors=candidates.filter(a=>a.place!=='Bezdroża'&&candidates.some(b=>a!==b&&a.place===b.place&&
  Math.hypot(...a.point.map((v,k)=>v-b.point[k]))<=15000))
 for(const {row,origin,mod} of records.values()){
  const id=lower(row.name),result=item(row.result)
  const parts=row.parts.filter(([key])=>key&&!key.startsWith('00000000-0000-0000')).map(([key,count])=>({...item(key),count}))
  const first=parts.find(p=>p.name)
  const name=g.label(row.name)||result.name||(first?'Nieznany przepis ze składnikiem „'+first.name+'”':'Nieznany przepis')
  const category=craft[row.craft]||'Inne'
  const skill=item(row.skill).name
  const stat=attributes[row.stat]
  const source=origin?.title||'Podstawa gry'
  const changed=mod&&origin!==mod?mod.title:''
  const search=norm([name,result.name,category,source,changed,skill,stat,...parts.map(p=>p.name)].join(' '))
  recipes.push({id,name,result,amount:row.amount,parts,category,skill,stat,level:row.level,source,changed,search,
   emptySlots:row.parts.length-parts.length,
   incomplete:!result.name||parts.length!==row.parts.length||parts.some(part=>!part.name),
   missingSkill:!!row.skill&&!row.skill.startsWith('00000000-0000-0000')&&!skill})
 }
 const variants=new Map()
 for(const r of recipes){
  if(!variants.has(r.name))variants.set(r.name,[])
  variants.get(r.name).push(r)
 }
 for(const rows of variants.values()){
  if(rows.length<2)continue
  for(const [index,r] of rows.entries()){
   const distinct=r.parts.find(p=>p.name&&rows.every(other=>other===r||!other.parts.some(t=>t.name===p.name)))
   r.variant=distinct?'Składnik · '+distinct.name:'Wariant '+(index+1)+' z '+rows.length
  }
 }
 const vendors={goods:new Map(),extra:new Map()},products=new Map()
 function index(map,key,row){
  if(!map.has(key))map.set(key,[])
  map.get(key).push(row)
 }
 traders.sort(sortByName)
 recipes.sort(sortByName)
 for(const npc of traders)for(const field of ['goods','extra'])
  for(const key of people.get(npc.id)[field])index(vendors[field],key,npc)
 for(const r of recipes)if(r.result.id&&r.result.id!==r.id)index(products,r.result.id,r)
 const sellers=(id,field='goods')=>vendors[field].get(lower(id))||[]
 function nearby(id,preferred='',coords=points(id)){
  const best=new Map()
  for(const [x,y,z] of coords){
   let closest,dist=300
   for(const a of anchors){
    if(a.id===lower(id))continue
    const [ax,ay,az]=a.point
    const d=Math.sqrt((ax-x)**2+(ay-y)**2+(az-z)**2)/100
    if(d<dist){dist=d;closest=a}
   }
   if(closest&&(!best.has(closest.place)||best.get(closest.place).distance>dist))
    best.set(closest.place,{...closest,distance:Math.round(dist)})
  }
  return [...best.values()].sort((a,b)=>Number(b.place===preferred)-Number(a.place===preferred)||a.distance-b.distance)
 }
 return {...g,people,chests,carriers,loot,points,conditional,appearances,equipment,items,products,clues,scripts,templateIds:ids,lessons:[...lessons.values()].sort(sortByName),
  teachers:teachers.sort(sortByName),traders,recipes,sellers,nearby}
}

export function itemLabel(g,id){
 const name=g.label(id)
 return name&&/^it_recipe_/i.test(id)?'Przepis · '+name:name
}

// Keep each distinct clue once. The audit records an example configuration for it.
export function sourceNotes(g,id){
 const notes=automaticSources(g,id)
 const who=n=>[n.name,n.place].filter(Boolean).join(' — ')
 for(const n of g.sellers(id))notes.push('Handel · '+who(n))
 for(const n of g.sellers(id,'extra'))notes.push('Tylko w szablonie handlarza · '+who(n))
 for(const {owners,cue,cost} of dialogSources(g,id))for(const owner of owners)
  notes.push([owner,cue&&'„'+cue+'”',cost&&cost+' szt. złota'].filter(Boolean).join(' · '))
 for(const k of g.carriers.get(id)||[]){
  const points=g.points(k)
  const loc=points.length===1?' · XYZ '+points[0].join(' / '):''
  notes.push('Możliwe źródło ze skryptu · '+g.label(k)+loc)
 }
 for(const {name,coords} of g.chests.get(id)||[])notes.push(name+' · XYZ '+coords.join(' / '))
 for(const [label,coords] of g.loot.get(id)||[])notes.push(label+(coords.length===1?' · XYZ '+coords[0].join(' / '):''))
 for(const r of g.products.get(id)||[])notes.push('Wytwarzanie · '+r.name+' · '+r.source)
 for(const [label,coords] of g.scripts.get(id)||[])notes.push(label+(coords.length?' · XYZ '+coords.map(p=>p.join(' / ')).join(' • '):''))
 if(!notes.length&&!g.points(id).length)notes.push(...(g.clues.get(id)?.keys()||[]))
 return notes
}

export function automaticSources(g,id){
 const notes=new Set()
 for(const i of regular((g.gifts.get(id)||[]).map(row=>row.info))){
  if(!system(i)&&(!/^G3_Interact_/i.test(i.Owner)||g.label(i.Owner)))continue
  const actions=liveActions(i)
  if(!actions.some(a=>reward(a)==='item'&&lower(a[3])===id))continue
  if(!system(i)){
   for(const p of g.points(i.Owner))notes.add('Interakcja z obiektem · XYZ '+p.join(' / '))
   continue
  }
  const needs=player(i.CondItemContainer)?split(i.CondItems):[]
  const skills=split(i.CondHasSkill).map(g.label).filter(Boolean)
  if(i.TeachSkill&&g.cue(i))notes.add('Przy nauce · „'+g.cue(i)+'”'+(Number(i.GoldCost)>0?' · '+i.GoldCost+' szt. złota':''))
  if(skills.length)notes.add('Wymagana umiejętność · '+skills.join(', ')+(needs?.length?' oraz '+needs.map(g.label).filter(Boolean).join(', '):''))
  if(!i.TeachSkill&&!skills.length){
   const exchanged=actions.filter(([cmd,src,,,n])=>cmd==='erase'&&player(src)&&Number(n)>0)
    .map(([,,,k,n])=>g.label(k)&&n+' × '+g.label(k)).filter(Boolean)
   if(exchanged.length&&!needs.some(k=>lower(k)===id+'_forsale')&&!id.endsWith('_forged'))
    notes.add('Możliwy wynik wymiany · gra zabiera '+exchanged.join(', ')+'.'+(i.CondPlayerKnows?' Wynik zależy od postępów w grze.':''))
   else if(i.InfoType==='3'&&g.cue(i))notes.add('Wybierz „'+g.cue(i)+'”')
   else if(i.ConditionType==='7'&&g.quests.has(lower(i.Quest)))notes.add('Otrzymasz automatycznie w trakcie zadania „'+g.title(i.Quest)+'”.')
  }
  if(needs.length!==1||i.CondItemAmounts!=='1')continue
  const item=lower(needs[0]),name=g.label(needs[0])
  const erase=actions.find(([cmd,src])=>cmd==='erase'&&player(src))
  if(!erase||!name)continue
  if(item===id+'_forsale'&&lower(erase[3])===item){
   notes.add('Po zdobyciu wersji handlowej „'+name+'” gra automatycznie wymienia ją na przepis. Sam warunek nie wskazuje sprzedawcy.')
   for(const note of sourceNotes(g,item))notes.add('Wersja handlowa · '+note)
  }else if(id===lower(erase[3])+'_forged'){
   notes.add('Gdy masz w ekwipunku „'+name+'”, gra zastępuje wcześniejszy przepis wariantem po wytworzeniu.')
  }
 }
 return Array.from(notes)
}

export function recipeVersion(g,r){
 const {variant,search,...recipe}=r
 const product=g.items.get(r.result.id)
 return {recipe,product}
}
