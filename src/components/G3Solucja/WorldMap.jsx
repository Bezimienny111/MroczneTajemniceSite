import React,{useEffect,useMemo,useRef,useState} from 'react'
import {norm} from './guide.mjs'
import {QuickFilters} from './Extras.jsx'
import {clusters,home,layers,magnify,mapRecords,mapTarget,move,onLayer,scaleOf,span} from './map.mjs'

const focused=({row,point})=>move(point[0],point[2],row.tab==='miejscowosci'?5:18)
const tabName=r=>layers[r.tab]||'Współrzędne'
const same=(a,b)=>a?.row===b.row&&a.point.join()===b.point.join()

function Terrain({assets,rows,view,setView,selected,choose}){
 const ref=useRef(null),pointers=useRef(new Map()),dragged=useRef(false)
 const [roads,showRoads]=useState(true)
 const [size,resize]=useState({w:1,h:1})
 const [failed,fail]=useState(false)
 const scale=scaleOf(view,size),width=scale*span
 const left=size.w/2+(home.x-view.x)*scale-width/2,top=size.h/2+(view.z-home.z)*scale-width/2
 const groups=useMemo(()=>clusters(rows,view,size),[rows,view,size])
 useEffect(()=>{
  const el=ref.current
  const observer=new ResizeObserver(()=>resize({w:el.clientWidth,h:el.clientHeight}))
  observer.observe(el)
  function wheel(e){
   if(e.ctrlKey||e.metaKey)return
   e.preventDefault()
   const box=el.getBoundingClientRect()
   setView(v=>magnify(v,{w:box.width,h:box.height},e.deltaY<0?1.25:.8,e.clientX-box.left-box.width/2,e.clientY-box.top-box.height/2))
  }
  el.addEventListener('wheel',wheel,{passive:false})
  return ()=>{observer.disconnect();el.removeEventListener('wheel',wheel)}
 },[setView])
 function start(e){
  if(e.button!==0)return
  if(!pointers.current.size)dragged.current=false
  pointers.current.set(e.pointerId,[e.clientX,e.clientY])
  e.target.setPointerCapture(e.pointerId)
 }
 function drag(e){
  const pts=pointers.current,prev=pts.get(e.pointerId)
  if(!prev)return
  const dx=e.clientX-prev[0],dy=e.clientY-prev[1]
  if(!dragged.current&&Math.hypot(dx,dy)<4)return
  if(!dragged.current)for(const id of pts.keys())e.currentTarget.setPointerCapture(id)
  dragged.current=true
  pts.set(e.pointerId,[e.clientX,e.clientY])
  const other=Array.from(pts.keys()).find(id=>id!==e.pointerId)
  if(other===undefined){
   setView(v=>move(v.x-dx/scaleOf(v,size),v.z+dy/scaleOf(v,size),v.zoom))
  }else{
   const [x,y]=pts.get(other),box=ref.current.getBoundingClientRect()
   const ratio=Math.hypot(x-e.clientX,y-e.clientY)/Math.max(1,Math.hypot(x-prev[0],y-prev[1]))
   setView(v=>magnify(v,size,ratio,x-box.left-size.w/2,y-box.top-size.h/2))
  }
 }
 function stop(e){pointers.current.delete(e.pointerId)}
 function zoom(factor){setView(v=>magnify(v,size,factor))}
 function keyboard(e){
  const d=75/scale
  const pan={ArrowLeft:[-d,0],ArrowRight:[d,0],ArrowUp:[0,d],ArrowDown:[0,-d]}[e.key]
  if(pan)setView(move(view.x+pan[0],view.z+pan[1],view.zoom))
  else if(['+','=','-'].includes(e.key))zoom(e.key==='-'?.5:2)
  else if(e.key==='Home')setView(home)
  else return
  e.preventDefault()
 }
 const meters=[1000,500,200,100,50,20,10,5,2,1].find(m=>m*100*scale<105)
 const blocked=groups.map(({x,y})=>[x-12,y-12,x+12,y+12])
 blocked.push([size.w-52,0,size.w,143],[0,0,66,80],[0,size.h-36,120,size.h],[size.w-160,size.h-43,size.w,size.h])
 function label({x,y},name){
  const w=name.length*7+14
  for(const [a,b] of [[x-w/2,y+13],[x-w/2,y-35],[x+14,y-11],[x-14-w,y-11]]){
   if(a<0||b<0||a+w>size.w||b+22>size.h||blocked.some(([l,t,r,d])=>a<r&&a+w>l&&b<d&&b+22>t))continue
   blocked.push([a,b,a+w,b+22])
   return <span style={{left:a-x+13,top:b-y+13,width:w}}>{name}</span>
  }
 }
 return <div className="mapFrame">
  <div className="mapScene" ref={ref} tabIndex={0} aria-label="Mapa świata. Strzałki przesuwają mapę, plus i minus zmieniają skalę, Home pokazuje cały świat."
   onKeyDown={keyboard} onPointerDown={start} onPointerMove={drag} onPointerUp={stop} onPointerCancel={stop}
   onClickCapture={e=>{if(dragged.current&&e.detail)e.stopPropagation()}}>
   <img alt="" draggable="false" className="mapTerrain" src={assets+'teren.png'} onError={()=>fail(true)} style={{left,top,width,height:width}}/>
   {roads&&<img alt="" draggable="false" className="mapRoads" src={assets+'drogi.webp'} onError={()=>fail(true)} style={{left,top,width,height:width}}/>}
   {failed&&<p role="alert">Nie udało się wczytać podkładu mapy.</p>}
   {groups.map(group=>{
    const {pins,x,y}=group,first=pins[0],multi=pins.length>1,city=first.row.tab==='miejscowosci'
    const active=pins.some(p=>same(selected,p))
    const text=multi?'Liczba punktów · '+pins.length:first.row.name
    function click(){
     if(multi&&view.zoom<64)setView(move(view.x+(x-size.w/2)/scale,view.z-(y-size.h/2)/scale,view.zoom*3))
     else choose(pins)
    }
    return <button key={group.key} style={{left:x,top:y}} className={'mapPin '+(multi?'cluster':city?'settlement':'spot')}
     aria-pressed={active} aria-label={text} title={text} onClick={click}>
     {multi?pins.length:city?<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M2 5h2v2h2V5h2v5h4V5h2v2h2V5h2v5l-1 1v6h-5v-3a2 2 0 0 0-4 0v3H3v-6l-1-1z"/></svg>:'◆'}
     {!multi&&(city||active||groups.length<=8)&&label(group,first.row.name)}
    </button>
   })}
  </div>
  <div className="mapCompass" aria-hidden="true">N<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="22" fill="none" stroke="currentColor"/><path fill="currentColor" d="M32 0l6 26 24 6-24 6-6 24-6-24L2 32l24-6z"/><path fill="#fff1ba" d="M32 0v32l6-6zM32 32L2 32l24-6zM32 32v30l-6-24zM32 32h30l-24 6z"/></svg></div>
  <div className="mapScale" style={{width:meters*100*scale}}>{meters} m</div>
  <label className="mapOverlay"><input type="checkbox" checked={roads} onChange={e=>showRoads(e.target.checked)}/> Drogi i zabudowa</label>
  <div className="mapTools">
   <button aria-label="Przybliż" disabled={view.zoom>=64} onClick={()=>zoom(2)}>+</button>
   <button aria-label="Oddal" disabled={view.zoom<=1} onClick={()=>zoom(.5)}>−</button>
   <button title="Cały świat" aria-label="Cały świat" onClick={()=>setView(home)}>⛶</button>
  </div>
 </div>
}

export default function WorldMap({g,target,assets}){
 const records=useMemo(()=>mapRecords(g),[g])
 const initial=useMemo(()=>mapTarget(records,target),[records,target])
 const [view,setView]=useState(()=>initial?focused(initial):home)
 const quest=target?.startsWith('zadanie=')?g.quests.get(target.slice(8))?.quest:null
 const [query,search]=useState(quest?.title||''),[layer,filter]=useState(quest?'cele':'')
 const [pins,select]=useState(initial?[initial]:[]),[index,setIndex]=useState(0)
 const [limit,more]=useState(50)
 const selected=pins[index],item=selected?.row
 const questSearch=quest&&query===quest.title
 const found=useMemo(()=>{
  const q=norm(query),words=q.split(/\s+/)
  if(!q||questSearch)return records
  const exact=[],partial=[]
  for(const r of records){
   if(!words.every(w=>r.search.includes(w)))continue
   const matches=norm(r.name)===q?exact:partial
   matches.push(r)
  }
  return exact.concat(partial)
 },[records,query,questSearch])
 const availableLayers=useMemo(()=>Object.fromEntries(Object.entries(layers)
  .filter(([key])=>key===layer||found.some(r=>onLayer(r,key,true)))),[found,layer])
 const results=useMemo(()=>questSearch&&layer==='cele'?found.filter(r=>r.tab==='cele'&&r.id===quest.id):
  found.filter(r=>onLayer(r,layer,!!query.trim())),[found,query,layer,quest,questSearch])
 const rows=useMemo(()=>item?[item]:results,[item,results])
 function choose(group){
  select(group);setIndex(0)
  if(group.length)setView(focused(group[0]))
  else setView(home)
 }
 function change(q,tab,viewpoint=home){search(q);filter(tab);select([]);setIndex(0);setView(viewpoint);more(50)}
 function reset(){
  if(target)location.hash='mapa'
  else change('','')
 }
 function pick(row){choose(row.points.map(point=>({row,point})))}
 const count=useMemo(()=>rows.reduce((n,r)=>n+r.points.length,0),[rows])
 return <>
 <QuickFilters label="Warstwy" options={{overview:'Przegląd świata',...availableLayers}} value={layer==='all'?'':layer||'overview'}
  change={key=>change(questSearch?'':query,key==='overview'?'':key||'all',view)}/>
 <section className="worldMap">
  <div className="mapFilter">
   <div className="libTitle"><h2>Mapa świata</h2><button onClick={reset}>Wyczyść</button></div>
   <input type="search" aria-label="Szukaj na mapie" placeholder="Postać, miejsce, przedmiot…" value={query} onChange={e=>change(e.target.value,layer)}
    onKeyDown={e=>{if(e.key==='Enter'&&results.length)pick(results[0])}}/>
   <select aria-label="Warstwa mapy" value={layer} onChange={e=>change(questSearch?'':query,e.target.value,view)}>
    <option value="">Przegląd świata</option>
    <option value="all">Wszystkie warstwy</option>
    {Object.entries(availableLayers).map(([k,name])=><option key={k} value={k}>{name}</option>)}
   </select>
   <small role="status">{target&&!initial&&!quest?'Punkt poza mapą lub błędny adres.':item?'Wybrano · '+item.name:'Wyniki · '+results.length+'   /   Pozycje · '+count}</small>
  </div>
  <div className="mapList" key={layer+query}>
   {results.slice(0,limit).map(r=><button key={r.key} onClick={()=>pick(r)} aria-pressed={r===item}>
    <b>{r.name}</b><small>{layer==='all'||!layer&&query?tabName(r):r.detail||tabName(r)}{r.points.length>1?' · '+r.points.length+' poz.':''}</small>
   </button>)}
   {results.length>limit&&<button onClick={()=>more(limit+50)}>Pokaż więcej ↓</button>}
   {!results.length&&<p>Brak wyników. Zmień warstwę lub nazwę.</p>}
  </div>
  <div className="mapViewer">
   <Terrain assets={assets} rows={rows} view={view} setView={setView} selected={selected} choose={choose}/>
   <div className="mapCaption">
    {item?<><div><b>{item.name}</b>
     <small>{item.tab==='miejscowosci'?'Orientacyjny środek okolicy':
       (item.tab==='teleporty'?'Miejsce znalezienia kamienia · ':item.tab==='przyloty'?'Cel teleportacji · ':item.tab==='cele'?item.detail+' · ':'')+'XYZ w cm · '+selected.point.join(' / ')}</small>
    </div>
    {pins.length>1&&<select aria-label="Pozycja na mapie" value={index} onChange={e=>{const i=Number(e.target.value);setIndex(i);setView(focused(pins[i]))}}>
     {pins.map((p,i)=><option key={i} value={i}>{i+1}. {p.row.name} · {p.point.join(' / ')}</option>)}
    </select>}
    {item.href&&<a href={item.href}>{item.tab==='cele'?'Otwórz zadanie':'Otwórz kartę'} →</a>}
    {item.tab==='miejscowosci'&&<button onClick={()=>change('','postacie',focused(selected))}>Postacie w okolicy</button>}
    <button onClick={()=>initial?reset():choose([])}>Wróć do wyników</button></>:
    <small>{layer==='teleporty'?'Znaczniki pokazują miejsca znalezienia kamieni. ':''}Kliknij znacznik lub liczbę, aby przybliżyć. Przeciągnij, aby przesunąć mapę.</small>}
   </div>
  </div>
  <small className="mapNote">Drogi i zarys zabudowy pochodzą z podstawowej gry i są orientacyjne. Punkty jaskiń pochodzą z mapy w grze. Pozycje zależą od zestawu i mogą zmieniać się w trakcie gry. Przy celach zadań pokazano znane wystąpienia wskazanej postaci lub obiektu.</small>
 </section>
 </>
}
