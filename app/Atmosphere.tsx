'use client';
import {useEffect} from 'react';

/** Moving light, parallax and the glass highlight. Sets CSS variables only. */
export default function Atmosphere(){
  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root=document.documentElement;
    let frame=0,x=0,y=0,target:HTMLElement|null=null,cx=0,cy=0;
    const paint=()=>{
      frame=0;
      root.style.setProperty('--px',x.toFixed(3));
      root.style.setProperty('--py',y.toFixed(3));
      root.style.setProperty('--sy',String(window.scrollY));
      if(target){const r=target.getBoundingClientRect();target.style.setProperty('--gx',`${cx-r.left}px`);target.style.setProperty('--gy',`${cy-r.top}px`);}
    };
    const queue=()=>{if(!frame) frame=requestAnimationFrame(paint);};
    const move=(e:PointerEvent)=>{
      x=e.clientX/window.innerWidth-.5;y=e.clientY/window.innerHeight-.5;cx=e.clientX;cy=e.clientY;
      target=(e.target as Element).closest<HTMLElement>('.post,.mapbox,.placecard,.learn-banner,.livenow');
      queue();
    };
    window.addEventListener('pointermove',move,{passive:true});
    window.addEventListener('scroll',queue,{passive:true});
    return ()=>{window.removeEventListener('pointermove',move);window.removeEventListener('scroll',queue);cancelAnimationFrame(frame);};
  },[]);
  return <div className="aurora" aria-hidden="true"><i/><i/><i/></div>;
}
