'use client';
import {useEffect,useRef,useState} from 'react';

type Bookmark={id:string;number:string;label:string};
export default function ProjectBookmarks({items}:{items:Bookmark[]}){
 const [active,setActive]=useState(items[0]?.id??'');
 const rail=useRef<HTMLElement>(null);
 const list=useRef<HTMLDivElement>(null);

 useEffect(()=>{
  const nav=rail.current;
  const root=nav?.closest<HTMLElement>('.portfolio');
  const header=document.querySelector<HTMLElement>('.site-header');
  if(!nav||!root)return;
  const sections=items.map(item=>({id:item.id,element:document.getElementById(item.id)})).filter(item=>item.element!==null);
  let frame=0;
  let headerHeight=header?.getBoundingClientRect().height??73;
  let narrow=false;
  let navHeight=0;
  const measure=()=>{
   headerHeight=header?.getBoundingClientRect().height??73;
   narrow=window.matchMedia('(max-width:1239px)').matches;
   navHeight=nav.getBoundingClientRect().height;
   root.style.setProperty('--portfolio-header-height',headerHeight+'px');
   root.style.setProperty('--portfolio-anchor-offset',Math.max(0,headerHeight+(narrow?navHeight+18:24)-95)+'px');
  };
  const update=()=>{
   frame=0;
   const threshold=Math.max(headerHeight+(narrow?navHeight:0)+28,Math.min(window.innerHeight*.28,230));
   let current=sections[0]?.id??'';
   for(const item of sections){
    if(item.element!.getBoundingClientRect().top<=threshold)current=item.id;
    else break;
   }
   const last=sections[sections.length-1];
   if(last&&window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3&&last.element!.getBoundingClientRect().top<window.innerHeight)current=last.id;
   setActive(current);
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
  const resize=()=>{measure();schedule()};
  const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(resize):null;
  if(header)observer?.observe(header);
  observer?.observe(nav);
  measure();schedule();
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',resize,{passive:true});
  window.addEventListener('hashchange',schedule);
  return ()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',resize);window.removeEventListener('hashchange',schedule);observer?.disconnect();if(frame)cancelAnimationFrame(frame);root.style.removeProperty('--portfolio-header-height');root.style.removeProperty('--portfolio-anchor-offset')};
 },[items]);

 useEffect(()=>{
  const container=list.current;
  if(!container||!window.matchMedia('(max-width:1239px)').matches)return;
  const link=Array.from(container.querySelectorAll<HTMLAnchorElement>('a')).find(a=>a.getAttribute('aria-current')==='location');
  if(!link)return;
  const outer=container.getBoundingClientRect(),inner=link.getBoundingClientRect();
  if(inner.left<outer.left||inner.right>outer.right){
   container.scrollTo({left:container.scrollLeft+(inner.left+inner.width/2)-(outer.left+outer.width/2),behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  }
 },[active]);

 return <aside className="project-bookmarks" ref={rail}>
  <nav aria-label="On this page">
   <p className="bookmark-heading">ON THIS PAGE</p>
   <div className="bookmark-list" ref={list}>
    {items.map(item=><a key={item.id} href={'#'+item.id} aria-current={active===item.id?'location':undefined} className={active===item.id?'bookmark-link is-active':'bookmark-link'}>{item.number?<span className="bookmark-number">{item.number}</span>:<span className="bookmark-lab" aria-hidden="true">↳</span>}<span>{item.label}</span></a>)}
   </div>
  </nav>
 </aside>;
}