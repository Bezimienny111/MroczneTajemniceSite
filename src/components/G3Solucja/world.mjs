// Track layer replacements by file, then apply the final sector configuration.
const stem=path=>path.split('/').pop().split('.').slice(0,-1).join('.')
const key=s=>s.trim().toLowerCase()
function push(map,name,row){
 if(!map.has(name))map.set(name,[])
 map.get(name).push(row)
}
export function worldIndex(layers){
 const templates=new Map(),files=new Map(),sectors=new Map(),flags=new Map()
 const changes=new Map(),places=new Map(),unread=new Set()
 for(const [block,mod] of layers){
  for(const name of block.unread||[])unread.add(name)
  for(const [path,value] of Object.entries(block.templates||{})){
   const old=templates.get(path)
   if(mod&&old?.[1]!==value?.[1]){
    if(old&&old[0]!==value?.[0])push(changes,key(old[0]),{kind:'asset',mod,name:old[0],file:path,what:'Usunięty szablon'})
    if(value)push(changes,key(value[0]),{kind:'asset',mod,name:value[0],file:path,what:old?'Zmiana szablonu':'Nowy szablon'})
   }
   templates.set(path,value)
  }
  for(const path of new Set([...Object.keys(block.world||{}),...Object.keys(block.chests||{}),...Object.keys(block.bags||{})])){
   const positions=block.world?.[path]||{}
   const old=files.get(path)?.positions||{}
   if(mod){
    for(const name of new Set([...Object.keys(old),...Object.keys(positions)])){
     if(JSON.stringify(old[name])!==JSON.stringify(positions[name])){
      push(changes,name,{kind:'asset',mod,name,file:path,what:'Rozmieszczenie · '+(old[name]?.length||0)+' → '+(positions[name]?.length||0)})
     }
    }
   }
   files.set(path,{mod,positions,people:block.people?.[path],chests:block.chests?.[path],bags:block.bags?.[path]})
  }
  for(const [path,names] of Object.entries(block.sectors||{})){
   const old=sectors.get(path)
   if(JSON.stringify(names)!==JSON.stringify(old?.names))sectors.set(path,{names,mod})
  }
  for(const [id,value] of Object.entries(block.flags||{})){
   if(flags.get(id)?.value!==value)flags.set(id,{mod,value})
  }
 }
 const membership=new Map()
 for(const [path,{names,mod}] of sectors)for(const name of names)push(membership,name,{id:stem(path),mod})
 const people=new Map(),containers=[],inventories=[],pending=[]
 for(const [path,{positions,mod,people:locals,chests,bags}] of files){
  const rules=membership.get((path.endsWith('.node')?'node/':'')+stem(path))||[]
  const active=rules.some(r=>flags.get(r.id)?.value)
  const disabled=rules.length>0&&rules.every(r=>flags.get(r.id)?.value===false)
  if(disabled)pending.push({sectors:rules.map(r=>r.id),positions,chests,bags})
  if(!disabled&&chests)containers.push(...chests)
  if(!disabled&&bags)inventories.push(...bags)
  if(!disabled&&locals)for(const [id,person] of Object.entries(locals)){
   if(active||!people.has(id))people.set(id,person)
  }
  for(const [name,coords] of Object.entries(positions)){
   for(const rule of rules){
    const flag=flags.get(rule.id)
    if(flag?.mod)push(changes,name,{kind:'asset',mod:flag.mod,name,file:path,what:'Sektor '+rule.id+(flag.value?' · włączony':' · wyłączony')})
    if(rule.mod)push(changes,name,{kind:'asset',mod:rule.mod,name,file:path,what:'Definicja sektora · '+rule.id})
   }
   push(places,name,{path,coords,mod,active,disabled})
  }
 }
 return {places,changes,people,layers,containers,inventories,pending,unread:Array.from(unread)}
}
