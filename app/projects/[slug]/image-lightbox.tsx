'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import type {PointerEvent as ReactPointerEvent} from 'react';
import './image-lightbox.css';

type ImageItem={title:string;src:string;source:string;sourceUrl:string;description:string};
type Point={x:number;y:number};
type View={scale:number;x:number;y:number};
const initial:View={scale:1,x:0,y:0};
const MIN_ZOOM=1,MAX_ZOOM=4;
const distance=(a:Point,b:Point)=>Math.hypot(a.x-b.x,a.y-b.y);
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));

export default function ImageLightbox({images,initialIndex,onClose}:{images:ImageItem[];initialIndex:number;onClose:()=>void}){
 const [index,setIndex]=useState(initialIndex);
 const [view,setView]=useState<View>(initial);
 const [natural,setNatural]=useState({w:0,h:0});
 const [size,setSize]=useState({w:0,h:0});
 const [failed,setFailed]=useState(false);
 const [dragging,setDragging]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const stage=useRef<HTMLDivElement>(null);
 const imgRef=useRef<HTMLImageElement>(null);
 const closeRef=useRef<HTMLButtonElement>(null);
 const points=useRef(new Map<number,Point>());
 const gesture=useRef<{x:number;y:number;panX:number;panY:number;tap:boolean;moved:boolean}|null>(null);
 const pinch=useRef<{distance:number;scale:number}|null>(null);
 const image=images[index];
 const fit=natural.w&&natural.h&&size.w&&size.h?Math.min(1,Math.max(1,size.w-24)/natural.w,Math.max(1,size.h-24)/natural.h):0;
 const baseW=natural.w*fit,baseH=natural.h*fit;
 const constrain=useCallback((v:View):View=>{
  const scale=clamp(v.scale,MIN_ZOOM,MAX_ZOOM);
  if(scale<=1)return initial;
  const maxX=Math.max(0,(baseW*scale-size.w)/2+12);
  const maxY=Math.max(0,(baseH*scale-size.h)/2+12);
  return {scale,x:clamp(v.x,-maxX,maxX),y:clamp(v.y,-maxY,maxY)};
 },[baseW,baseH,size.w,size.h]);
 const zoom=useCallback((amount:number)=>setView(v=>constrain({...v,scale:v.scale+amount})),[constrain]);
 const toggle=useCallback(()=>setView(v=>v.scale>1?initial:constrain({scale:2,x:0,y:0})),[constrain]);
 const reset=()=>setView(initial);
 const navigate=useCallback((step:number)=>{
  setIndex(i=>(i+step+images.length)%images.length);
  setView(initial);setNatural({w:0,h:0});setFailed(false);
  points.current.clear();gesture.current=null;pinch.current=null;setDragging(false);
 },[images.length]);

 useEffect(()=>{
  const el=dialog.current;
  if(!el)return;
  const previous=document.activeElement instanceof HTMLElement?document.activeElement:null;
  const oldOverflow=document.body.style.overflow;
  const oldPadding=document.body.style.paddingRight;
  const scrollbar=window.innerWidth-document.documentElement.clientWidth;
  if(scrollbar>0)document.body.style.paddingRight=scrollbar+'px';
  document.body.style.overflow='hidden';
  el.showModal();
  closeRef.current?.focus({preventScroll:true});
  return ()=>{
   if(el.open)el.close();
   document.body.style.overflow=oldOverflow;
   document.body.style.paddingRight=oldPadding;
   previous?.focus({preventScroll:true});
  };
 },[]);
 useEffect(()=>{
  const el=stage.current;if(!el)return;
  const measure=()=>{setSize({w:el.clientWidth,h:el.clientHeight})};
  measure();
  const ro=new ResizeObserver(measure);ro.observe(el);
  return ()=>ro.disconnect();
 },[]);
 useEffect(()=>{setView(v=>constrain(v))},[constrain]);
 useEffect(()=>{
  const el=stage.current;if(!el)return;
  const wheel=(e:WheelEvent)=>{if(failed||!fit)return;e.preventDefault();setView(v=>constrain({...v,scale:v.scale*Math.exp(-e.deltaY*.002)}))};
  el.addEventListener('wheel',wheel,{passive:false});
  return ()=>el.removeEventListener('wheel',wheel);
 },[constrain,failed,fit]);
 const pointerDown=(e:ReactPointerEvent<HTMLDivElement>)=>{
  if(e.pointerType==='mouse'&&e.button!==0)return;
  if(failed||!fit)return;
  points.current.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(points.current.size===1)gesture.current={x:e.clientX,y:e.clientY,panX:view.x,panY:view.y,tap:e.target===imgRef.current,moved:false};
  if(points.current.size===2){
   const [a,b]=Array.from(points.current.values());
   pinch.current={distance:Math.max(1,distance(a,b)),scale:view.scale};
   if(gesture.current)gesture.current.moved=true;
  }
  e.currentTarget.setPointerCapture(e.pointerId);
 };
 const pointerMove=(e:ReactPointerEvent<HTMLDivElement>)=>{
  if(!points.current.has(e.pointerId))return;
  points.current.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(points.current.size>=2&&pinch.current){
   const [a,b]=Array.from(points.current.values());
   const scale=pinch.current.scale*distance(a,b)/pinch.current.distance;
   setView(v=>constrain({...v,scale}));
   if(gesture.current)gesture.current.moved=true;
   return;
  }
  const g=gesture.current;
  if(!g)return;
  const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(Math.hypot(dx,dy)>5)g.moved=true;
  if(g.moved&&view.scale>1){setDragging(true);setView(v=>constrain({...v,x:g.panX+dx,y:g.panY+dy}))}
 };
 const pointerEnd=(e:ReactPointerEvent<HTMLDivElement>,cancelled=false)=>{
  if(!points.current.has(e.pointerId))return;
  const wasMulti=points.current.size>1;
  points.current.delete(e.pointerId);
  if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
  if(!points.current.size){
   if(!cancelled&&!wasMulti&&gesture.current?.tap&&!gesture.current.moved)toggle();
   gesture.current=null;pinch.current=null;setDragging(false);
  }else{
   const remaining=Array.from(points.current.values())[0];
   gesture.current={x:remaining.x,y:remaining.y,panX:view.x,panY:view.y,tap:false,moved:true};
   pinch.current=null;
  }
 };
 return createPortal(<dialog ref={dialog} className="image-lightbox" aria-label="Portfolio image viewer" onCancel={e=>{e.preventDefault();onClose()}}
  onClick={e=>{if(e.target===e.currentTarget)onClose()}}
  onKeyDown={e=>{if(e.key==='ArrowLeft'&&images.length>1){e.preventDefault();navigate(-1)}else if(e.key==='ArrowRight'&&images.length>1){e.preventDefault();navigate(1)}else if(e.key==='+'||e.key==='='){e.preventDefault();zoom(.25)}else if(e.key==='-'){e.preventDefault();zoom(-.25)}else if(e.key==='0'){e.preventDefault();reset()}}}>
 <div className="lightbox-panel">
  <header className="lightbox-toolbar"><div className="lightbox-heading"><strong>{image.title}</strong><span>{index+1} / {images.length}</span></div><button ref={closeRef} type="button" className="lightbox-close" onClick={onClose} aria-label="이미지 팝업 닫기" title="Close (Esc)">×</button></header>
  <div ref={stage} className={'lightbox-stage'+(view.scale>1?' is-zoomed':'')+(dragging?' is-dragging':'')} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={e=>pointerEnd(e)} onPointerCancel={e=>pointerEnd(e,true)}>
    {failed?<div className="lightbox-error"><p>이미지를 불러올 수 없습니다.</p><a href={image.sourceUrl} target="_blank" rel="noopener noreferrer">원본 자료 보기 ↗</a></div>:<img key={image.src} ref={imgRef} src={image.src} alt={image.title} draggable={false} referrerPolicy="no-referrer"
     onLoad={e=>{setNatural({w:e.currentTarget.naturalWidth,h:e.currentTarget.naturalHeight})}} onError={()=>setFailed(true)}
     style={{width:baseW||undefined,height:baseH||undefined,visibility:fit?'visible':'hidden',transform:'translate(-50%, -50%) translate('+view.x+'px, '+view.y+'px) scale('+view.scale+')'}}/>}
  </div>
  <footer className="lightbox-controls">
   <div className="lightbox-group"><button type="button" onClick={()=>navigate(-1)} disabled={images.length<2} title="Previous (←)" aria-label="이전 이미지">‹</button><button type="button" onClick={()=>navigate(1)} disabled={images.length<2} title="Next (→)" aria-label="다음 이미지">›</button></div>
   <div className="lightbox-group lightbox-zoom"><button type="button" onClick={()=>zoom(-.25)} disabled={failed||view.scale<=1} title="Zoom out" aria-label="축소">−</button><button type="button" className="lightbox-percent" onClick={reset} title="Reset zoom (0)" aria-label="기본 확대 상태">{Math.round(view.scale*100)}%</button><button type="button" onClick={()=>zoom(.25)} disabled={failed||view.scale>=MAX_ZOOM} title="Zoom in" aria-label="확대">+</button></div>
   <a className="lightbox-source" href={image.sourceUrl} target="_blank" rel="noopener noreferrer">Source ↗</a>
  </footer>
  <p className="lightbox-hint">이미지 클릭 · 휠 / 핀치 확대 · 드래그 이동 · ESC 닫기</p>
 </div>
 </dialog>,document.body);
}
