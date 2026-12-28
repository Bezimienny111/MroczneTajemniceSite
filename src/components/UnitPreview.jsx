import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import s from "../pages/disciples.module.css";

const actions = {idle:"Spoczynek", attack:"Atak", hit:"Trafienie"};

function Clip({clip, name}) {
  const {width, height, columns, frames, art} = clip;
  const url = useBaseUrl("/disciples/art/"+art+".webp");
  const [frame,setFrame] = useState(0);
  const [playing,setPlaying] = useState(()=>!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [status,setStatus] = useState("loading");
  const [slow,setSlow] = useState(false);
  const sheet = useRef(null);
  const canvas = useRef(null);
  useLayoutEffect(()=>{
    if (status!=="ready") return;
    const ctx = canvas.current.getContext("2d");
    const x = frame%columns*width, y = Math.floor(frame/columns)*height;
    ctx.clearRect(0,0,width,height);
    ctx.drawImage(sheet.current,x,y,width,height,0,0,width,height);
  },[status,frame,columns,width,height]);
  useEffect(()=>{
    if (!playing || status!=="ready") return;
    const timer = setInterval(()=>setFrame(n=>(n+1)%frames),slow ? 160 : 80);
    return ()=>clearInterval(timer);
  },[frames,playing,slow,status]);
  return <>
    <div className={s.stage}>
      {status!=="ready" && <span role="status">{status==="loading" ? "Wczytywanie…" : "Nie udało się wczytać animacji."}</span>}
      <img hidden ref={sheet} src={url} alt="" onLoad={()=>setStatus("ready")} onError={()=>setStatus("error")}/>
      <canvas className={s.frame} ref={canvas} width={width} height={height} role="img"
        aria-label={name} style={{maxWidth:width*2.5}}/>
    </div>
    <div className={s.timeline}>
      <input type="range" min="1" max={frames} value={frame+1} aria-label="Klatka animacji"
        onChange={e=>{setPlaying(false);setFrame(Number(e.target.value)-1);}}/>
      <span>{frame+1} / {frames}</span>
    </div>
    <div className={s.modes}>
      <button onClick={()=>setPlaying(!playing)}>{playing ? "Ⅱ Pauza" : "▶ Odtwórz"}</button>
      <button aria-pressed={slow} onClick={()=>setSlow(!slow)}>Tempo ½×</button>
    </div>
  </>;
}

export default function UnitPreview({name, animations}) {
  const dialog = useRef(null);
  const [action,setAction] = useState(null);
  return <>
    <button className={s.previewButton} onClick={()=>{
      setAction(Object.keys(animations)[0]);
      dialog.current.showModal();
    }}>▶ Animacje</button>
    <dialog className={s.preview} ref={dialog} aria-label={"Animacje bojowe · "+name}
      onClose={()=>setAction(null)} onClick={e=>{if(e.target===dialog.current) dialog.current.close();}}>
      <div>
        <form method="dialog"><button className={s.close} aria-label="Zamknij podgląd">×</button></form>
        <small>Animacje bojowe</small>
        <h2>{name}</h2>
        <div className={s.modes} role="group" aria-label="Rodzaj animacji">
          {Object.keys(animations).map(key=><button key={key} aria-pressed={action===key}
            onClick={()=>setAction(key)}>{actions[key]}</button>)}
        </div>
        {action && <Clip key={action} clip={animations[action]} name={name+" · "+actions[action]}/>}
      </div>
    </dialog>
  </>;
}
