import {projects as baseProjects,type PortfolioProject} from './portfolio-updates';
export type {PortfolioProject} from './portfolio-updates';

const newProjects:PortfolioProject[]=[
{
 slug:'krx-exture',type:'Professional Experience',year:'2008–2009 / 2013–2014',
 organization:'KOSCOM · Korea Exchange (KRX)',title:'KRX EXTURE / EXTURE+',subtitle:'Capital Market System Migration · Data Integrity',
 sectionTitle:'CAPITAL MARKET SYSTEM MIGRATION',sectionDescription:'증권시장 차세대시스템 구축 및 전환 사례',
 summary:'증권시장 플랫폼 전환에 따른 레거시 데이터 표준화, 정규화, Unix/Linux Migration 및 인터페이스·데이터 정합성 검증.',
 tags:['Unix','Linux','C/C++','Data Modeling','Shell Script','Data Integrity'],accent:'blue',
 flow:['Legacy Analysis','Data Standardization','Unix / Linux Migration','Data Verification'],
 overview:'KRX EXTURE 및 EXTURE+ 차세대 프로젝트 참여. 레거시 거래 데이터의 코드 체계와 참조 관계를 표준화·정규화하고, Unix 기반 환경에서 Linux/x86 기반으로 전환되는 과정의 호환성과 데이터 정합성을 검증.',
 responsibilities:[
 ['Data Standardization','거래 데이터셋 분석, 코드 체계 및 참조 관계 정리, 데이터 표준화·정규화.'],
 ['Unix-to-Linux Migration','OS 전환에 따른 데이터 타입, 바이트 정렬, 문자 처리 방식의 차이 분석 및 배치 스크립트 개발.'],
 ['Synchronous / Asynchronous Processing','동기식에서 비동기식 처리 구조로 전환되는 환경에서 인터페이스와 데이터 처리 결과 검증.'],
 ['Data Integrity & Deployment','대규모 테스트·배포 과정에서 데이터 건수, 인터페이스 및 처리 결과 정합성 검증.']
 ],
 mapping:[['Data Layer','레거시 데이터 구조 표준화·정규화'],['Operating System','Unix → Linux/x86 전환 영향 분석'],['Interface','동기식·비동기식 처리 환경의 데이터 연계 검증'],['Testing & Deployment','데이터 건수 및 처리 결과 비교, 배치 스크립트 개발']],
 evidence:'코스콤 · EXTURE+ 구현사례',url:'https://koscom.co.kr/portal/main/contents.do?menuNo=200430',
 note:'개인 수행 범위는 시장정보·데이터 구조·전환 검증 업무. 거래소 전체 매매체결 아키텍처와 성능 지표는 별도 공개 자료로 구분.'
},
{
 slug:'woori-next-generation',type:'Professional Experience',year:'2017.03–2017.07',
 organization:'Woori Bank · WiBee Bank / Next-Generation',title:'Woori Bank Next-Generation System',subtitle:'Core Banking · COBOL-to-Java Migration',
 sectionTitle:'CORE BANKING APPLICATION MIGRATION',sectionDescription:'은행 계정계 시스템 전환 개발 사례',
 summary:'위비뱅크 차세대 대응 개발. 수신부대 업무분석, COBOL 기반 계정계 분석 및 MDA 기반 Java 전환 개발.',
 tags:['COBOL','Java','Oracle','MDA','BANCS','Core Banking'],accent:'blue',
 flow:['Legacy COBOL','Business Analysis','MDA Framework','Java Migration'],
 overview:'우리은행 위비뱅크 차세대 대응개발팀에서 수신부대 업무 개발을 담당. 기존 COBOL 기반 계정계 시스템을 분석하고 SK C&C MDA/BANCS 환경에서 Java 기반 전환 개발을 수행.',
 responsibilities:[
 ['Business Analysis','수신부대 계정계 업무 및 기존 처리 로직 분석.'],
 ['Legacy COBOL Analysis','기존 COBOL 프로그램과 데이터 구조 및 업무 흐름 분석.'],
 ['MDA-Based Development','SK C&C MDA/BANCS 환경에서 데이터 구조와 서비스 로직 재구성.'],
 ['Java Migration','차세대 시스템에 대응하는 Java 기반 수신부대 개발.']
 ],
 mapping:[['Business Domain','위비뱅크 차세대 대응 · 수신부대'],['Legacy Application','COBOL 기반 계정계 분석'],['Application Framework','MDA / BANCS'],['Development','Java 기반 전환 개발']],
 evidence:'우리금융그룹 · WINI 구축 및 가동 연혁',url:'https://www.woorifg.com/kor/company/introduce/history/contentsid/219/index.do',
 note:'개인 수행 기간은 2017년 3~7월. WINI의 전체 시스템 가동 및 이후 서비스 화면은 별도 공개 자료에 해당.'
},
{
 slug:'mirae-asset-life-ifrs9',type:'Professional Experience',year:'2017.08–2017.12',
 organization:'Mirae Asset Life · Financial Accounting',title:'Mirae Asset Life IFRS9',subtitle:'Financial Accounting System · FAMS / SAP Integration',
 sectionTitle:'FINANCIAL ACCOUNTING SYSTEM INTEGRATION',sectionDescription:'보험사 국제회계기준 도입 및 시스템 개발 사례',
 summary:'IFRS9 도입에 따른 재무회계 FAMS 시스템 개발 및 DB 설계, C/C++ 기반 회계 데이터 인터페이스와 SAP 연계 개발.',
 tags:['IFRS9','FAMS','C/C++','Unix','TUXEDO','SAP','DB Design'],accent:'blue',
 flow:['Accounting Requirements','FAMS Development','Database Design','SAP Integration'],
 overview:'미래에셋생명 재무회계팀의 IFRS9 회계기준 도입 개발 담당. 회계 기준 변경에 맞춰 FAMS 시스템을 개발하고 DB를 설계했으며, 회계 데이터 인터페이스 및 SAP 연계 처리 로직을 구현.',
 responsibilities:[
 ['IFRS9 Requirements','회계기준 도입에 따른 재무회계 시스템 변경 대응.'],
 ['FAMS & Database Design','재무회계 솔루션 FAMS 개발 및 DB 설계.'],
 ['Accounting Data Interface','C/C++ 기반 회계 데이터 연계 및 정합성을 고려한 처리 로직 개발.'],
 ['SAP Integration','Unix/TUXEDO 기반 분산 환경에서 SAP 인터페이스 개발.']
 ],
 mapping:[['Accounting System','IFRS9 도입 대응 · FAMS'],['Database','회계 데이터 구조 및 DB 설계'],['Middleware','Unix / TUXEDO 분산 트랜잭션 환경'],['Interface','C/C++ / SAP 연계 개발']],
 evidence:'아주경제 · 아시아나IDT IFRS9 시스템 구축 보도 (2017.04.26)',url:'https://www.ajunews.com/view/20170426152952300',
 note:'2017년 시스템 개발 이력과 이후 보험사의 회계기준 적용·공시 실적은 별개.'
},
{
 slug:'kdb-next-generation',type:'Professional Experience',year:'2018.01–2019.04',
 organization:'Korea Development Bank (KDB)',title:'KDB Next-Generation System',subtitle:'Contact Center · IVR & Interface Architecture',
 sectionTitle:'ENTERPRISE BANKING SYSTEM INTEGRATION',sectionDescription:'금융공기업 차세대시스템 구축 사례',
 summary:'통합콜센터 및 고객상담 Sub PL. IVR 재구축, 상담 업무 분석·설계·개발, 대내외 인터페이스 표준화 및 전산센터 이전 관련 업무.',
 tags:['IVR','Interface Design','Sub PL','C','BANCS','NEXCORE','Data Center'],accent:'blue',
 flow:['Contact Center','IVR Design','Interface Integration','Data Center Migration'],
 overview:'한국산업은행 차세대 프로젝트에서 통합콜센터 및 고객상담 Sub PL을 담당. IVR 장비 재구축과 고객상담 시스템의 분석·설계 및 연계 개발을 수행하고, 전산센터와 백업센터 이전에 따른 시스템 안정성 설계에 참여.',
 responsibilities:[
 ['Contact Center Sub PL','통합콜센터 및 고객상담 업무의 분석·설계·개발 수행.'],
 ['IVR Architecture','콜센터 IVR 재구축 및 상담업무 차세대 개발 지원.'],
 ['Interface Standardization','대내외 인터페이스 분석·설계, 표준화 및 연계 구조 개선.'],
 ['Data Center Migration','하남 전산센터 이전과 백업시스템 구축 관련 차세대 업무 및 안정성 설계 참여.']
 ],
 mapping:[['Business Domain','통합콜센터 및 고객상담'],['Application / Interface','IVR 재구축 및 상담 시스템 연계'],['Framework','BANCS / NEXCORE'],['Infrastructure','전산센터·백업센터 이전 관련 업무']],
 evidence:'BI KOREA · 산업은행 차세대 가동 (2019.05.08)',url:'https://m.bikorea.net/news/articleView.html?idxno=23400',
 note:'하남 IT센터 준공 사진과 전행 시스템 가동 자료는 사업 전체 범위에 대한 공개 자료.'
}
];

const order=['krx-exture','koscom-mdcs','woori-next-generation','mirae-asset-life-ifrs9','kdb-next-generation','kb-personal-banking-u2l','ksure-next-generation','lg-sap-hana-migration','citibank-core-decoupling'];
const all=[...baseProjects,...newProjects];
export const professionalProjects=order.map(slug=>{const p=all.find(x=>x.slug===slug);if(!p)throw new Error('Missing portfolio project: '+slug);return p;});
export const researchProjects=baseProjects.filter(p=>p.type!=='Professional Experience');
export const projects=[...professionalProjects,...researchProjects];
export const extraEvidenceSlugs=newProjects.map(p=>p.slug);
