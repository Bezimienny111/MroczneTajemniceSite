import {attributes,lower,norm,regular,system} from './guide.mjs'
import {discipline} from './catalog.mjs'

export const atlasSections={postacie:'Postacie',miejscowosci:'Miejscowości',umiejetnosci:'Umiejętności',zaklecia:'Zaklęcia',bonusy:'Bonusy',teleporty:'Teleporty'}
const byName=(a,b)=>a.name.localeCompare(b.name,'pl')
const unique=values=>[...new Set(values.filter(Boolean))]
function record(data,terms=[]){
 return {...data,search:norm([data.name,data.category,data.variant,data.source,data.changed,...terms].join(' '))}
}

export const protection=['PROT_BLADE','PROT_IMPACT','PROT_MISSILE','PROT_FIRE','PROT_ICE','PROT_LIGHTNING']
export const armorStat=(r,tag)=>r.bonus?.find(([k])=>k===tag)?.[1]??0
export function fitsArmor(r,f){
 if(protection.some(tag=>f[tag]&&armorStat(r,tag)<Number(f[tag])))return false
 if(f.skill==='none'?r.skills.length:f.skill&&!r.skills.includes(f.skill))return false
 if(f.attribute==='none'&&r.needs.length)return false
 if(f.attribute&&f.attribute!=='none'&&!r.needs.some(([tag])=>tag===f.attribute))return false
 if(r.needs.some(([tag,n])=>f[tag]&&n>Number(f[tag])))return false
 return !f.bonus||armorStat(r,f.bonus)>0||r.grants.includes(f.bonus)
}
export function armorOrder(filters){
 const sort=filters.sort||'name',field=sort.replace(/^-/,'')
 const value=r=>field==='gold'?r.gold||0:field==='requirement'?
  Math.max(0,...r.needs.filter(([k])=>!filters.attribute||filters.attribute===k).map(([,n])=>n)):armorStat(r,field)
 return (a,b)=>(sort.startsWith('-')?-1:1)*(field==='name'?byName(a,b):value(a)-value(b))||byName(a,b)
}

function description(g,id){
 const value=g.txt.get('itemdesc_'+id)?.trim()
 return value&&!['-','---','???'].includes(value)&&!value.includes('_')?value:''
}

function powerFiles(g){
 const files=new Map(),origins=new Map()
 for(const [block,mod] of g.world.layers)for(const [path,r] of Object.entries(block.abilities||{})){
  if(!r){files.delete(path);continue}
  const id=lower(r.name)
  if(!origins.has(id))origins.set(id,mod?.title||'Podstawa gry')
  if(JSON.stringify(files.get(path)?.r)!==JSON.stringify(r))files.set(path,{r,mod})
 }
 return {files,origins}
}

export function abilities(g){
 const {files,origins}=powerFiles(g),byGuid=new Map(),linked=new Map(),byId=new Map()
 for(const {r} of files.values())byGuid.set(r.guid,r)
 for(const item of g.items.values())if(item.spell){
  if(!linked.has(item.spell))linked.set(item.spell,[])
  linked.get(item.spell).push(item)
 }
 const nameOf=r=>r&&(g.label(r.name)||linked.get(r.guid)?.find(i=>i.id.startsWith('it_scroll_'))?.name)
 for(const [path,{r,mod}] of files){
  if(r.kind==='projectile'||r.teleport)continue
  const id=lower(r.name),spell=r.kind==='spell',name=nameOf(r)
  if(!name||name==='???'||!id.startsWith(spell?'spl_':'perk_'))continue
  const items=linked.get(r.guid)||[]
  const teachers=g.teachers.filter(t=>t.lessons.some(s=>s.id===id))
  const scroll=spell&&/_scrolls?(?:_\d+)?$/.test(id)
  const baseId=id.replace(/_scrolls?(?:_\d+)?$/,'')
  const projectile=byGuid.get(r.spawn)
  const source=origins.get(id),changed=mod&&source!==mod.title?mod.title:''
  const skills=r.skills.filter(k=>!k.startsWith('00000000-')).map(k=>{
   const ref=byGuid.get(k)
   return {id:lower(ref?.name),name:nameOf(ref),spell:ref?.kind==='spell'}
  })
  const desc=description(g,'it_'+baseId.replace(/^spl_/,'spell_'))||description(g,id)||items.map(i=>description(g,i.id)).find(Boolean)
  const category=spell?(scroll?'Warianty zwojów':teachers.length?'Z nauczycielem':'Pozostałe zaklęcia'):discipline(id)
  const god=path.match(/_(innos|adanos|beliar)_(?:scrolls_)?spl_/i)?.[1].toLowerCase()
  const school=spell?(god&&g.txt.get('hl_'+god)||'Inne'):undefined
  const duration=spell&&desc?.match(/\bna (\d+) sekund(?:y|ę)?\b/i)?.[1]
  const variant=[r.lp>0&&!scroll&&r.lp+' PN',spell&&r.minMana>0&&'Mana · '+r.minMana+(r.maxMana>r.minMana?'–'+r.maxMana:'')].filter(Boolean).join(' · ')
  byId.set(id,record({...r,id,name,source,changed,desc,category,school,teachers,items,skills,scroll,baseId,variant,duration,
   projectile:projectile?.kind==='projectile'?projectile:undefined},
   [desc,school,god,...teachers.map(t=>t.name),...skills.map(s=>s.name),...r.needs.map(([tag])=>attributes[tag])]))
 }
 const list=[...byId.values()].sort(byName)
 for(const r of list)r.variants=list.filter(v=>v!==r&&v.baseId===r.baseId).map(v=>({id:v.id,name:v.name,scroll:v.scroll}))
 return list
}

const cities={
 Myrtana:['Ardea','Cape Dun','Reddock','Montera','Okara','Trelis','Nemora','Geldern','Silden','Faring','Gotha','Vengard'],
 Nordmar:['Klan Młota','Klan Ognia','Klan Wilka','Klasztor Innosa'],
 Varant:['Braga','Ben Erai','Lago','Ben Sala','Bakaresh','Mora Sul','Ishtar','Świątynia Mora Sul','Świątynia Al Shedim','Oaza Hurita']
}
const cityNames=Object.values(cities).flat()
const city=name=>name==='Klasztor'?'Klasztor Innosa':name
export const regionOf=place=>Object.keys(cities).find(k=>cities[k].includes(city(place)))||'Inne'
export const cityId=name=>norm(city(name)).replaceAll(' ','-')
const destinations={alshedim:'Świątynia Al Shedim',beliar:'Bakaresh',innos:'Klasztor Innosa',king:'Vengard',
 leavevangard:'Vengard',vangardtempel:'Vengard',bridge:'Silden',bakareshoasis:'Bakaresh',faringcastle:'Faring',
 hammerclanerzofen:'Klan Młota',huritplace:'Oaza Hurita',morasultemple:'Świątynia Mora Sul',zuben:'Ishtar',
 fireclan:'Klan Ognia',hammerclan:'Klan Młota',wolfclan:'Klan Wilka',monastery:'Klasztor Innosa',kapdun:'Cape Dun'}
export function teleports(g){
 const result=[]
 const spells=new Map()
 for(const {r} of powerFiles(g).files.values())if(r.teleport&&/^spl_teleport_/i.test(r.name))spells.set(r.guid,lower(r.name).slice(4))
 for(const item of g.items.values()){
  if(!item.id.startsWith('it_teleport_'))continue
  const key=item.id.slice(12)
  const desc=description(g,item.id).replace(/^[TТ][eе]l[eе][pр][oо]rt/i,'Teleport').replace(/\.$/,'')
  const town=destinations[key]||cityNames.find(n=>cityId(n).replaceAll('-','')===key)
  const category=regionOf(town)
  const marker=spells.get(item.spell)
  const arrivals=marker?g.points(marker):[]
  const name=desc|| (town?'Teleport · '+town:arrivals.length?'Teleport do nieznanego miejsca':'Nieustalony cel')
  result.push(record({id:item.id,name,category,town,item,arrivals,source:item.source,variant:item.source},[town,item.name]))
 }
 return result.sort((a,b)=>Number(a.name==='Nieustalony cel')-Number(b.name==='Nieustalony cel')||byName(a,b))
}

export function bonuses(g){
 const rows=[]
 for(const item of g.items.values()){
  if(!item.bonus||![16,17,21,44,54].includes(item.use))continue
  const stats=item.bonus.filter(([tag,n,op])=>attributes[tag]&&n>0&&op!==2&&(!['HP','MP','SP'].includes(tag)||op===1))
  if(!stats.length)continue
  const desc=description(g,item.id)
  const confirmed=/na stałe|permanentn|trwale/i.test(desc)
  const permanentSkill=g.label('Perk_PotionPerm')
  const recipe=permanentSkill&&(g.products.get(item.id)||[]).find(r=>r.skill===permanentSkill)
  const category=item.use===44?'Księgi i tablice':item.category
  const variant=stats.map(([tag,n])=>'+'+n+' '+attributes[tag]).join(' · ')
  rows.push(record({id:item.id,name:item.name,item,desc,confirmed,permanentRecipe:recipe?.id,source:item.source,category,stats,variant},[desc]))
 }
 for(const entry of g.all){
  const tag=entry.q.AttribSuccess,n=Number(entry.q.AttribSuccessAmount)
  if(!attributes[tag]||!(n>0))continue
  rows.push(record({id:'zadanie-'+entry.id,name:entry.title,quest:entry.id,category:'Nagrody za zadania',
   stats:[[tag,n]],variant:'+'+n+' '+attributes[tag]},[entry.place]))
 }
 return rows.sort(byName)
}

export const characterId=id=>!/^(g3_|world_|sh$|driveaway$|auftraggeber$)|tester|queststatus/.test(id)
export function characters(g){
 const quests=new Map(),people=[]
 for(const entry of g.all){
  const owners=unique(regular(entry.dialogs).filter(i=>!system(i)).map(i=>lower(i.Owner)))
  for(const id of owners){
   if(!quests.has(id))quests.set(id,[])
   quests.get(id).push(entry)
  }
 }
 for(const {id,name,place} of g.people.values()){
  if(!name||name==='???'||!characterId(id))continue
  const trader=g.traders.find(t=>t.id===id),teacher=g.teachers.find(t=>t.id===id)
  const tasks=quests.get(id)||[]
  if(!tasks.length&&!trader&&!teacher&&!g.world.people.has(id))continue
  const close=g.points(id).length===1?g.nearby(id)[0]:null
  const near=close&&close.distance<=120?city(close.place):''
  const category=city(place)||near||'Nieustalona okolica'
  const variant=[trader&&'Handel',teacher&&'Nauka',tasks.length&&'Zadania · '+tasks.length].filter(Boolean).join(' · ')
  const town=cityNames.includes(category)?category:undefined
  people.push(record({id,name,category,near,town,variant,trader,teacher,tasks},[near,...tasks.map(q=>q.title)]))
 }
 return people.sort(byName)
}

export function towns(g){
 const people=characters(g),stones=teleports(g),rows=[]
 const nearby=[]
 for(const item of g.items.values()){
  if(!item.type&&!['Pancerze','Hełmy','Tarcze','Pierścienie','Amulety','Klucze'].includes(item.category))continue
  for(const ref of g.nearby(item.id))if(ref.distance<=120)nearby.push({item,...ref})
 }
 for(const [category,names] of Object.entries(cities))for(const name of names){
  const tasks=g.all.filter(q=>city(q.place)===name)
  const npcs=people.filter(p=>p.category===name||p.near===name)
  const traders=g.traders.filter(t=>city(t.place)===name||npcs.some(p=>p.trader===t))
  const teachers=g.teachers.filter(t=>city(t.place)===name||npcs.some(p=>p.teacher===t))
  const ports=stones.filter(s=>s.town===name)
  const items=nearby.filter(r=>city(r.place)===name).sort((a,b)=>a.distance-b.distance)
  if(!tasks.length&&!npcs.length&&!ports.length&&!items.length)continue
  const variant='Zadania · '+tasks.length+' · Postacie · '+npcs.length
  rows.push(record({id:cityId(name),name,category,tasks,npcs,traders,teachers,ports,items,variant},
   [...tasks.map(q=>q.title),...npcs.map(p=>p.name),...items.map(r=>r.item.name)]))
 }
 return rows.sort(byName)
}

export function atlasRows(g,tab){
 if(tab==='postacie')return characters(g)
 if(tab==='miejscowosci')return towns(g)
 if(tab==='bonusy')return bonuses(g)
 if(tab==='teleporty')return teleports(g)
 return abilities(g).filter(r=>r.kind===(tab==='zaklecia'?'spell':'skill'))
}
