import React, {useEffect, useRef} from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";

export default function CardArt({digest}) {
  const url = useBaseUrl("/disciples/art/"+digest+".webp");
  const ref = useRef(null);
  useEffect(()=>{
    const img = new Image();
    img.onload = ()=>{
      const canvas = ref.current;
      if (!canvas) return;
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      // The game uses magenta as a transparency key. Palette conversion can shift it.
      const pixels = ctx.getImageData(0, 0, img.width, img.height);
      const d = pixels.data;
      for (let i=0; i<d.length; i+=4) {
        if (d[i]>230 && d[i+1]<65 && d[i+2]>230) d[i+3]=0;
      }
      ctx.putImageData(pixels, 0, 0);
    };
    const observer = new IntersectionObserver(([entry])=>{
      if (entry.isIntersecting) {
        observer.disconnect();
        img.src = url;
      }
    }, {rootMargin:"120px"});
    observer.observe(ref.current);
    return ()=>{ observer.disconnect(); img.onload = null; };
  },[url]);
  return <canvas key={url} ref={ref} aria-hidden="true"/>;
}
