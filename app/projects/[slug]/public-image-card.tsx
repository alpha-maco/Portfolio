'use client';
import {useState} from 'react';
import {usePathname} from 'next/navigation';
import ImageLightbox from './image-lightbox';
export type PublicImage={title:string;src:string;source:string;sourceUrl:string;description:string;wide?:boolean};
export default function PublicImageCard({image}:{image:PublicImage}){
 const [failed,setFailed]=useState(false);
 const [gallery,setGallery]=useState<{images:PublicImage[];index:number}|null>(null);
 const pathname=usePathname();
 const enabled=pathname==='/projects/krx-exture';
 return <figure className={'public-image-card'+(image.wide?' public-wide':'')} data-lightbox-image={enabled?JSON.stringify(image):undefined}>
 <figcaption><h3>{image.title}</h3><p>{image.description}</p></figcaption>
 {failed?<a className="public-image-fallback" href={image.sourceUrl} target="_blank" rel="noopener noreferrer">원본 자료에서 이미지 보기 ↗</a>:
 <a className="public-image-link" href={image.src} target={enabled?undefined:'_blank'} rel="noopener noreferrer" aria-label={image.title+(enabled?' 이미지 확대 보기':' 원본 이미지 보기 (새 탭)')} aria-haspopup={enabled?'dialog':undefined}
 onClick={event=>{if(!enabled||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 const elements=event.currentTarget.closest('.public-gallery')?.querySelectorAll<HTMLElement>('[data-lightbox-image]');
 const images=elements?Array.from(elements).map(el=>JSON.parse(el.dataset.lightboxImage!) as PublicImage):[image];
 setGallery({images,index:Math.max(0,images.findIndex(x=>x.src===image.src))});
 }}>
 <img src={image.src} alt={image.title} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={()=>setFailed(true)}/>
 <span className="public-expand" aria-hidden="true">{enabled?'＋':'↗'}</span></a>}
 <a className="public-source" href={image.sourceUrl} target="_blank" rel="noopener noreferrer">Source · {image.source} ↗</a>
 {enabled&&gallery&&<ImageLightbox images={gallery.images} initialIndex={gallery.index} onClose={()=>setGallery(null)}/>}
 </figure>;
}
