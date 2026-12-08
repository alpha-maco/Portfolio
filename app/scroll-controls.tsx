'use client';
import {useEffect,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import {usePathname} from 'next/navigation';

export default function ScrollControls(){
 const pathname=usePathname();
 const [header,setHeader]=useState<HTMLElement|null>(null);
 const [progress,setProgress]=useState(0);
 const [visible,setVisible]=useState(false);
 useEffect(()=>{setHeader(document.querySelector<HTMLElement>('.site-header'));},[]);
 useEffect(()=>{
   let frame=0;
   const update=()=>{
     frame=0;
     const root=document.scrollingElement||document.documentElement;
     const maximum=Math.max(0,root.scrollHeight-root.clientHeight);
     const offset=Math.max(0,root.scrollTop);
     const percent=maximum>0?Math.min(100,Math.max(0,offset/maximum*100)):0;
     setProgress(percent);
     setVisible(offset>100);
   };
   const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
   update();
   window.addEventListener('scroll',schedule,{passive:true});
   window.addEventListener('resize',schedule);
   const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(schedule):null;
   observer?.observe(document.body);
   observer?.observe(document.documentElement);
   return ()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);observer?.disconnect();if(frame)cancelAnimationFrame(frame);};
 },[pathname]);
 const toTop=()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 return <>
 {header&&createPortal(<div className="scroll-progress-track" role="progressbar" aria-label="Page scroll progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}><div className="scroll-progress-fill" style={{width:progress+'%'}}/></div>,header)}
 <button type="button" className={'scroll-top'+(visible?' is-visible':'')} aria-label="Back to top" aria-hidden={!visible} tabIndex={visible?0:-1} onClick={toTop}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 14 6-6 6 6"/></svg><span>TOP</span></button>
 </>;
}