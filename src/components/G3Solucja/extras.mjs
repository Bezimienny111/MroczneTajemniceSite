import {attributes,factions,groups,layersFor,lower,norm,regular,split,system,timeLimit} from './guide.mjs'
import {liveActions} from './catalog.mjs'
import {regionOf} from './atlas.mjs'

// Each list offers the rows that pass every filter except the one being edited.
export function facets(rows,filters){
 const rules=Object.entries(filters)
 return (...skip)=>{
  const active=rules.filter(([key])=>!skip.includes(key))
  return rows.filter(r=>active.every(([,test])=>test(r)))
 }
}

export function choices(values,current){
 const unique=new Set(values.filter(Boolean))
 if(current)unique.add(current)
 return Array.from(unique).sort((a,b)=>Number(a==='Inne')-Number(b==='Inne')||a.localeCompare(b,'pl'))
}

export function gearOptions(rows,value,fits){
 const available=key=>{
  const other={...value,[key]:''}
  return rows.filter(r=>fits(r,other))
 }
 const skills=available('skill'),attributes=available('attribute')
 return {
  types:choices(available('type').map(r=>r.type),value.type),
  skills:choices(skills.flatMap(r=>r.skills),value.skill==='none'?'':value.skill),
  noSkill:value.skill==='none'||skills.some(r=>!r.skills.length),
  tags:choices(attributes.flatMap(r=>r.needs.map(([tag])=>tag)),value.attribute==='none'?'':value.attribute),
  noAttribute:value.attribute==='none'||attributes.some(r=>!r.needs.length)
 }
}

export function usesOf(g,id){
 const tasks=[],recipes=[]
 for(const {q,title,variant,id:key} of g.all){
  if(q.Type!=='0')continue
  const amounts=(q.DeliveryAmounts||'').split(';')
  for(const [i,name] of (q.DeliveryEntities||'').split(';').entries()){
   if(lower(name)===id)tasks.push({id:key,name:title,count:Number(amounts[i])||null,variant})
  }
 }
 for(const r of g.recipes){
  const count=r.parts.reduce((n,p)=>p.id===id?n+p.count:n,0)
  if(count)recipes.push({id:r.id,name:r.name,count,variant:r.variant})
 }
 return {tasks,recipes}
}

export function rewards(g){
 const rows=[]
 for(const entry of g.all){
  const {q,id,title,variant,place}=entry
  const gains=[]
  function add(kind,name,value,option=''){
   const amount=Number(value)
   if(name&&amount)gains.push({kind,name,amount,option})
  }
  function local(key,value,option){
   add(key==='VarantRaidersFraction'?'Frakcja':'Miasto',groups[key]||g.label(key),value,option)
  }
  local(q.EnclaveSuccess,q.EnclaveSuccessAmount)
  add('Frakcja',factions[q.PoliticalSuccess],q.PoliticalSuccessAmount)
  add('Cecha',attributes[q.AttribSuccess],q.AttribSuccessAmount)
  for(const i of regular(entry.dialogs)){
   if(system(i)||lower(i.Quest)!==id)continue
   for(const [cmd,,dst,arg,n] of liveActions(i)){
    if(!['modreputenc','modreputpol'].includes(cmd))continue
    const option=[g.label(i.Owner),i.InfoType==='3'&&g.cue(i)].filter(Boolean).join(' · ')
    if(cmd==='modreputenc')local(dst,n,option||'Rozmowa')
    else add('Frakcja',groups[arg]||g.label(arg),n,option||'Rozmowa')
   }
  }
  const time=timeLimit(q),xp=Number(q.ExperiencePoints)||0
  if(!gains.length&&!time&&!xp)continue
  const search=norm([title,place,variant,...gains.flatMap(v=>[v.name,v.option])].join(' '))
  const cities=gains.filter(v=>v.kind==='Miasto').map(v=>v.name)
  const town=place==='Klasztor Innosa'?'Klasztor':place
  const places=regionOf(town)==='Inne'?cities:[town,...cities]
  rows.push({id,title,variant,place,xp,time,gains,search,cities,places,region:entry.region})
 }
 return rows
}

export function rewardFilters(rows,{query,target,region,city,onlyTime}){
 const words=norm(query).split(/\s+/).filter(Boolean)
 const [kind]=target.split('/')
 const locations=(r,k)=>k==='Miasto'?r.cities:r.places
 const inRegion=town=>!region||regionOf(town)===region
 const fallbackRegion=r=>['Myrtana','Varant','Nordmar'].includes(r.region)?r.region:'Inne'
 function located(r,k,where){
  const towns=locations(r,k)
  if(where)return towns.includes(where)&&inRegion(where)
  if(!region)return true
  if(towns.length)return towns.some(inRegion)
  return k!=='Miasto'&&fallbackRegion(r)===region
 }
 const matches=v=>!target||target===v.kind||target===v.kind+'/'+v.name
 const byType=r=>target==='xp'?r.xp>0:target?r.gains.some(matches):r.gains.length||r.xp>0||onlyTime
 const found=rows.filter(r=>words.every(w=>r.search.includes(w)))
 const base=onlyTime?found.filter(r=>r.time):found
 const typeRows=base.filter(byType)
 const filtered=typeRows.filter(r=>located(r,kind,city))
 const hasTime=found.some(r=>r.time&&(!target||byType(r))&&located(r,kind,city))
 const regions=choices(typeRows.flatMap(r=>{
  const towns=locations(r,kind)
  return towns.length?towns.map(regionOf):fallbackRegion(r)
 }),region)
 const cities=choices(typeRows.flatMap(r=>locations(r,kind)).filter(inRegion),city)
 const values=k=>choices(base.filter(r=>located(r,k,city)).flatMap(r=>r.gains.filter(v=>v.kind===k).map(v=>v.name)),kind===k?target.split('/')[1]:'')
 const hasXP=target==='xp'||base.some(r=>r.xp>0&&located(r,'xp',city))
 return {filtered,regions,cities,values,hasXP,hasTime,matches}
}

export function lessonPrices(data,g,alt){
 const files=new Map()
 for(const [block] of layersFor(data,g.order,!alt))for(const [path,i] of Object.entries(block.i)){
  if(i)files.set(path,i)
  else files.delete(path)
 }
 const other=new Map()
 for(const i of files.values())other.set(lower(i.Name),i)
 const result=new Map()
 function record(owner,i,shared=false){
  const skill=i.TeachSkill||i.TeachAttrib
  const key=owner+'/'+lower(skill)
  const v=other.get(lower(i.Name))
  const cost=Number(i.GoldCost)
  const match=v&&lower(v.Owner)===lower(i.Owner)&&lower(v.TeachSkill||v.TeachAttrib)===lower(skill)&&v.TeachAttribValue===i.TeachAttribValue
  const otherCost=match&&Number(v.GoldCost)>0?Number(v.GoldCost):null
  const levels=split(i.CondReputAmount),relations=split(i.CondReputRelation)
  const requirements=split(i.CondReputGroup).map((tag,j)=>{
   const name=attributes[tag]||groups[tag]||g.label(tag)
   return name&&levels[j]&&name+' · '+({MIN:'min. ',MAX:'maks. '}[relations[j]]||'')+levels[j]
  }).filter(Boolean)
  const amount=Number(i.TeachAttribValue)
  const cue=g.cue(i)
  const detail=i.TeachAttrib&&amount>0?'W danych nauki · +'+amount:''
  if(detail)requirements.push(detail)
  if(cue&&(detail||norm(cue)!==norm(g.label(skill))))requirements.push('Opcja „'+cue+'”')
  if(i.CondPlayerKnows||i.CondPlayerKnowsNot)requirements.push('Dostęp zależy od wcześniejszych wyborów.')
  const row={cost,otherCost,requirements,shared}
  if(!result.has(key))result.set(key,[])
  const options=result.get(key)
  if(!options.some(r=>JSON.stringify(r)===JSON.stringify(row)))options.push(row)
 }
 for(const teacher of g.teachers)for(const i of teacher.prices)record(teacher.id,i)
 for(const {data:i} of g.infos.values()){
  if(lower(i.Owner)==='pc_hero'&&i.ConditionType==='16'&&i.InfoType==='3'&&!i.CondSecondaryNPC&&
     (i.TeachSkill||i.TeachAttrib)&&Number(i.GoldCost)>0)record('*',i,true)
 }
 return result
}

export function comparison(left,right){
 const rows=[]
 function add(label,a,b,prefer=0){
  if(a==null&&b==null)return
  const delta=a!=null&&b!=null&&prefer?Math.sign((a-b)*prefer):0
  rows.push({label,a,b,delta})
 }
 add('Obrażenia',left.damage,right.damage,1)
 for(const field of ['needs','bonus']){
  const values=r=>new Map((r[field]||[]).map(([key,v,op])=>[key+(op===2?'%':''),v]))
  const a=values(left),b=values(right)
  for(const key of new Set([...a.keys(),...b.keys()])){
   const label=(attributes[key.replace('%','')]||'Cecha')+(key.endsWith('%')?' (%)':'')
   add((field==='needs'?'Wymagana cecha · ':'Premia · ')+label,a.get(key)??0,b.get(key)??0,field==='needs'?-1:1)
  }
 }
 add('Wymagane umiejętności',left.skills.join(', ')||'—',right.skills.join(', ')||'—')
 add('Premie do umiejętności',left.grants.join(', ')||'—',right.grants.join(', ')||'—')
 add('Wartość w złocie',left.gold,right.gold)
 add('Pochodzenie',left.source,right.source)
 return rows
}
