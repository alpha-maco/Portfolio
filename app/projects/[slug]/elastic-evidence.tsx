import './elastic-evidence.css';

const images=[
 {file:'apache-dashboard',title:'Apache 로그 기반 웹 트래픽 분석 대시보드',width:1907,height:929},
 {file:'process-relationship',title:'Sysmon 기반 프로세스 관계 시각화',width:828,height:461},
 {file:'sysmon-monitoring-dashboard',title:'Windows Sysmon 이벤트 모니터링 대시보드',width:828,height:846},
 {file:'security-event-analysis-dashboard',title:'Sysmon 보안 이벤트 통합 분석 대시보드',width:1371,height:645}
];

export default function ElasticEvidence(){
 return <section id="elastic-evidence" className="detail-section elastic-evidence" aria-labelledby="elastic-evidence-heading">
 <p className="eyebrow dark">03 / PORTFOLIO EVIDENCE</p>
 <h2 id="elastic-evidence-heading">Kibana Dashboards &amp; Security Visualization</h2>
 <p className="muted evidence-hint">이미지를 클릭하면 원본 크기로 확대하여 볼 수 있습니다.</p>
 <div className="evidence-grid">
 {images.map((image,i)=>{const src='/images/elastic/'+image.file+'.png';return <figure className="evidence-card" key={image.file}>
 <figcaption><span className="evidence-number">{String(i+1).padStart(2,'0')}</span><span>{image.title}</span></figcaption>
 <a className="evidence-image" href={src} target="_blank" rel="noopener noreferrer" aria-label={image.title+' 원본 이미지 보기 (새 탭)'}>
 <img src={src} alt={image.title} width={image.width} height={image.height} loading="lazy" decoding="async"/>
 <span className="evidence-expand" aria-hidden="true">↗</span>
 </a>
 </figure>})}
 </div>
 </section>
}