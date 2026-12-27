import {characters,teleports,towns} from './atlas.mjs'
import {lower,norm,player,split} from './guide.mjs'

// G3Studio terrain.py uses a 4 km square. North is positive Z, Y is elevation.
export const span=400000
export const home={x:-50000,z:-10000,zoom:1}
export const layers={miejscowosci:'Miejscowości',postacie:'Postacie',handlarze:'Handlarze',nauczyciele:'Nauczyciele',
 teleporty:'Kamienie teleportacyjne',przyloty:'Cele teleportacji',przedmioty:'Przedmioty w terenie',rosliny:'Rośliny',
 jaskinie:'Jaskinie',skrzynie:'Skrzynie i skarby',przeciwnicy:'Przeciwnicy z zadań',cele:'Cele zadań'}
export const inMap=([x,y,z])=>Number.isFinite(x)&&Number.isFinite(z)&&(y===null||Number.isFinite(y))&&
 Math.abs(x-home.x)<=span/2&&Math.abs(z-home.z)<=span/2

// Approximate settlement centres from the median positions of local characters.
function centre(g,city){
 const pts=city.npcs.map(p=>g.points(p.id)).filter(list=>list.length===1).flat().filter(inMap)
 if(!pts.length)return []
 const median=i=>pts.map(p=>p[i]).sort((a,b)=>a-b)[Math.floor(pts.length/2)]
 return [[median(0),null,median(2)]]
}

export function questPoints(g,q){
 const ids=['0','11'].includes(q.Type)?[]:split(q.DeliveryEntities)
 const targets=new Set(ids.concat(split(q.DestinationEntity)).map(lower))
 return Array.from(targets).filter(k=>!player(k)&&g.label(k)&&g.points(k).some(inMap))
}

export function mapRecords(g){
 const rows=[]
 function add(tab,row,coords=g.points(row.id),card=tab){
  const points=[...new Map(coords.filter(inMap).map(p=>[p.join(),p])).values()]
  if(!points.length)return
  const name=row.name,detail=row.place||row.category
  const href=card===null?'':'#'+(card?card+'/':'')+encodeURIComponent(row.id)
  rows.push({tab,id:row.id,key:tab+'/'+row.id+'/'+(row.subject||''),name,detail,href,points,search:norm([name,detail,row.id].join(' '))})
 }
 for(const r of towns(g))add('miejscowosci',r,centre(g,r))
 for(const r of characters(g))add('postacie',r)
 for(const r of g.traders)add('handlarze',r)
 for(const r of g.teachers)add('nauczyciele',r)
 for(const r of teleports(g)){
  add('teleporty',r)
  add('przyloty',r,r.arrivals,'teleporty')
 }
 for(const r of g.items.values())if(!r.id.startsWith('it_teleport_'))add('przedmioty',r)
 for(const id of g.world.places.keys()){
  const cave=id.match(/^map_caves_(myrtana|varant|nordmar)_\$_cave_(\d+)$/)
  if(cave)add('jaskinie',{id,name:'Jaskinia '+Number(cave[2]),category:cave[1][0].toUpperCase()+cave[1].slice(1)},g.points(id),null)
 }
 const chests=new Map()
 for(const [owner,coords,npc] of g.world.inventories){
  if(npc||!/chest|unique|treasure/i.test(owner))continue
  const id=lower(owner)
  if(!chests.has(id))chests.set(id,[])
  chests.get(id).push(coords)
 }
 for(const [id,coords] of chests)add('skrzynie',{id,name:g.label(id)||'Skrytka'},coords,null)
 const enemies=new Set()
 for(const {id,title,place,q} of g.all){
  const targets=split(q.DeliveryEntities).map(lower).filter(k=>!player(k))
  if(['2','12'].includes(q.Type))for(const k of targets)if(g.label(k))enemies.add(k)
  for(const key of questPoints(g,q)){
   const who=g.label(key)
   if(who)add('cele',{id,subject:key,name:title,category:who+(place?' · '+place:'')},g.points(key),'')
  }
 }
 for(const id of enemies)add('przeciwnicy',{id,name:g.label(id)},g.points(id),null)
 return rows.sort((a,b)=>a.name.localeCompare(b.name,'pl'))
}

export function onLayer(r,layer,searching){
 if(layer==='all')return true
 if(layer==='rosliny')return r.tab==='przedmioty'&&r.detail==='Rośliny'
 if(layer)return r.tab===layer
 return searching||r.tab==='miejscowosci'
}

export function mapTarget(rows,target){
 if(!target||!/^(-?\d+(?:\.\d+)?,){2}-?\d+(?:\.\d+)?$/.test(target))return
 const point=target.split(',').map(Number)
 if(!inMap(point))return
 const row=rows.find(r=>r.tab!=='cele'&&r.points.some(p=>p.join()===target))
 return {point,row:row||{name:'Wskazane miejsce',points:[point]}}
}

const clamp=(n,min,max)=>Math.min(max,Math.max(min,n))
export const scaleOf=(view,size)=>Math.min(size.w,size.h)*view.zoom/span
export function move(x,z,zoom){
 return {x:clamp(x,home.x-span/2,home.x+span/2),z:clamp(z,home.z-span/2,home.z+span/2),zoom:clamp(zoom,1,64)}
}
export function magnify(view,size,factor,dx=0,dy=0){
 const zoom=clamp(view.zoom*factor,1,64)
 const delta=(1-view.zoom/zoom)/scaleOf(view,size)
 return move(view.x+dx*delta,view.z-dy*delta,zoom)
}

export function clusters(rows,view,size){
 const groups=new Map(),scale=scaleOf(view,size)
 const cell=rows.length<=28?28:40
 for(const row of rows)for(const point of row.points){
  const x=size.w/2+(point[0]-view.x)*scale,y=size.h/2+(view.z-point[2])*scale
  if(x<0||x>size.w||y<0||y>size.h)continue
  const key=Math.floor(point[0]*scale/cell)+','+Math.floor(point[2]*scale/cell)
  if(!groups.has(key))groups.set(key,{key,x:0,y:0,pins:[]})
  const group=groups.get(key)
  group.pins.push({row,point})
  group.x+=(x-group.x)/group.pins.length
  group.y+=(y-group.y)/group.pins.length
 }
 return Array.from(groups.values())
}
