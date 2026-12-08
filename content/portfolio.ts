import {projects as initialProjects} from './projects';
export type PortfolioProject=(typeof initialProjects)[number]&{sectionTitle?:string;sectionDescription?:string;outcome?:string};
const additionalProjects:PortfolioProject[]=[
  {
    "slug": "lg-sap-hana-migration",
    "type": "Professional Experience",
    "year": "2022.09–2023.04",
    "organization": "LG Group · Enterprise Resource Planning (ERP)",
    "title": "LG SAP HANA Migration",
    "subtitle": "Legacy ERP Migration & In-Memory Data Processing",
    "summary": "Legacy ERP 시스템 분석 및 SAP HANA 기반 전환 개발. 데이터 처리 구조 고도화와 Agile 기반 요구사항 반영 및 기능 개선.",
    "tags": [
      "SAP HANA",
      "ERP Migration",
      "In-Memory",
      "Agile"
    ],
    "accent": "blue",
    "flow": [
      "Legacy ERP",
      "System Analysis",
      "SAP HANA",
      "Function Improvement"
    ],
    "overview": "LG 계열사의 기존 ERP(Enterprise Resource Planning, 전사적 자원관리) 시스템을 SAP HANA 기반으로 전환하는 프로젝트에 참여. 기존 업무 기능과 데이터 처리 구조를 분석하고, SAP 기반 전환 개발과 인메모리 데이터 처리 구조 구현을 수행.",
    "responsibilities": [
      [
        "Legacy ERP Analysis",
        "기존 ERP 시스템의 업무 기능 및 데이터 처리 구조 분석."
      ],
      [
        "SAP HANA Migration",
        "SAP HANA 기반 ERP 전환 개발 및 기존 업무 기능의 전환 대응."
      ],
      [
        "In-Memory Processing",
        "인메모리 기반 데이터 처리 구조 구현."
      ],
      [
        "Agile Development",
        "Agile 방식의 요구사항 반영 및 기능 개선."
      ]
    ],
    "mapping": [
      [
        "Legacy ERP",
        "SAP HANA 기반 ERP 전환"
      ],
      [
        "Data Processing",
        "In-Memory 기반 처리 구조"
      ],
      [
        "Business Functions",
        "요구사항 반영 및 기능 개선"
      ],
      [
        "Development Approach",
        "Agile 기반 개발"
      ]
    ],
    "evidence": "",
    "url": "",
    "note": "업무 범위와 전환 방향을 요약한 개념적 표현. 실제 시스템 내부 구성도나 성능 측정 수치는 포함하지 않음.",
    "sectionTitle": "ERP PLATFORM MIGRATION",
    "sectionDescription": "ERP 프로젝트의 설계 개발 전환 사례",
    "outcome": "데이터 처리 성능 향상 및 ERP 시스템 확장성 개선."
  },
  {
    "slug": "ksure-next-generation",
    "type": "Professional Experience",
    "year": "2020.06–2022.07",
    "organization": "Korea Trade Insurance Corporation (K-SURE)",
    "title": "K-Sure Next-Generation System",
    "subtitle": "Interface Architecture & System Enhancement",
    "summary": "차세대 아키텍처 팀에서 대내외 인터페이스 설계 총괄. API 연계, MSA 전환 지원, L4 설계 및 Linux 시스템 엔지니어링, 데이터 분석 플랫폼 및 클라우드 연계 구조 개선.",
    "tags": [
      "Java",
      "ProFrame",
      "ProObject",
      "WebtoB",
      "API",
      "MSA",
      "L4",
      "Linux",
      "System Engineering"
    ],
    "accent": "blue",
    "flow": [
      "Interface Design",
      "API Integration",
      "MSA Transition",
      "Data & Cloud"
    ],
    "overview": "한국무역보험공사 차세대 시스템 고도화 프로젝트의 아키텍처 팀 소속으로 대내외 인터페이스 설계를 총괄. API(Application Programming Interface, 응용 프로그래밍 인터페이스) 기반 연계 구조 설계, MSA(Microservices Architecture, 마이크로서비스 아키텍처) 전환 지원, 데이터 분석 플랫폼 및 클라우드 연계 구조 개선을 수행. L4 네트워크 설계 및 Linux 시스템 엔지니어링을 수행.",
    "responsibilities": [
      [
        "Interface Architecture",
        "아키텍처 팀에서 대내외 인터페이스 설계 총괄."
      ],
      [
        "API Integration",
        "API 기반 시스템 간 연계 구조 설계."
      ],
      [
        "MSA Transition",
        "마이크로서비스 구조로의 전환 지원."
      ],
      [
        "Data & Cloud Integration",
        "데이터 분석 플랫폼 및 클라우드 연계 구조 개선."
      ],
      [
        "L4 Network Design",
        "L4 기반 네트워크 및 부하 분산 구조 설계."
      ],
      [
        "Linux System Engineering",
        "Linux 기반 시스템 엔지니어링 업무 수행."
      ]
    ],
    "mapping": [
      [
        "Enterprise Interfaces",
        "대내외 인터페이스 설계"
      ],
      [
        "Integration Architecture",
        "API 기반 연계 구조"
      ],
      [
        "System Structure",
        "MSA 전환 지원 및 모듈화"
      ],
      [
        "Data Platform",
        "데이터 분석 플랫폼·클라우드 연계"
      ],
      [
        "Network Architecture",
        "L4 네트워크 설계 및 Load Balancing"
      ],
      [
        "System Engineering",
        "Linux 시스템 엔지니어링"
      ]
    ],
    "evidence": "",
    "url": "",
    "note": "업무 범위를 개념적으로 정리한 내용이며, 실제 내부 네트워크·인터페이스 명세 및 고객사 구성도는 제외.",
    "sectionTitle": "NEXT-GENERATION SYSTEM DEVELOPMENT",
    "sectionDescription": "금융공기업 차세대시스템 구축 사례",
    "outcome": "시스템 확장성 및 모듈화 구조 개선."
  },
  {
    "slug": "kb-personal-banking-u2l",
    "type": "Professional Experience",
    "year": "2019.11–2020.05",
    "organization": "KB Kookmin Bank · Personal Banking",
    "title": "KB Personal Banking U2L Migration",
    "subtitle": "Mobile & Web Banking · Unix-to-Linux Migration",
    "summary": "개인 비대면 뱅킹 상품의 웹·앱 개발, 업무분석 및 데이터 전환. Java/MDA 기반 애플리케이션 개발과 Unix 기반 시스템의 Linux 환경 전환 수행.",
    "tags": [
      "Java",
      "MDA",
      "U2L",
      "Digital Banking",
      "Data Migration",
      "Linux"
    ],
    "accent": "blue",
    "flow": [
      "Web & App",
      "Business Analysis",
      "Data Migration",
      "U2L Migration"
    ],
    "overview": "KB국민은행 개인 앱·웹 뱅킹 U2L(Unix to Linux) 전환 프로젝트. 비대면 금융상품 업무분석, Java/MDA 기반 웹·앱 개발 및 데이터 전환, Linux 환경에 맞춘 시스템 전환 업무를 수행.",
    "responsibilities": [
      [
        "Personal Digital Banking",
        "개인 비대면 뱅킹 상품의 웹 및 앱 서비스 개발."
      ],
      [
        "Business Analysis & Java Development",
        "비대면 금융상품 업무분석 및 Java/MDA(Model Driven Architecture, 모델 주도 아키텍처) 기반 애플리케이션 개발."
      ],
      [
        "Data Migration",
        "비대면 상품 관련 기존 데이터의 전환 처리."
      ],
      [
        "Unix-to-Linux Migration",
        "Java 기반 애플리케이션의 Linux 환경 전환 개발 및 기존 Unix 시스템의 Linux 전환 처리."
      ]
    ],
    "mapping": [
      [
        "Digital Channels",
        "개인 앱·웹 뱅킹 서비스 개발"
      ],
      [
        "Business Analysis / Application",
        "금융상품 업무분석 및 Java/MDA 기반 전환 개발"
      ],
      [
        "Data Layer",
        "비대면 상품 데이터 전환"
      ],
      [
        "Operating System",
        "Unix → Linux 환경 전환 및 Java 애플리케이션 전환 개발"
      ]
    ],
    "evidence": "",
    "url": "",
    "note": "전환 업무의 범위를 보여주는 개념적 표현. 실제 은행 시스템 구성이나 전환 절차의 상세 명세는 포함하지 않음.",
    "sectionTitle": "DIGITAL BANKING PLATFORM MIGRATION",
    "sectionDescription": "금융 IT 프로젝트의 설계 개발 운영 사례"
  },
  {
    "slug": "citibank-core-decoupling",
    "type": "Professional Experience",
    "year": "2023.05–2025.12",
    "organization": "Citibank Korea · Corporate Banking",
    "title": "Citibank Core De-Coupling Project",
    "subtitle": "Core Banking Connectivity & Legacy Platform Enhancement",
    "summary": "기업금융 시스템 운영 및 접근 제어 관리, Core Firm Banking의 X.25 → TCP/IP 전환, 외화송금 시스템 Linux Migration.",
    "tags": [
      "Linux",
      "Pro*C",
      "TCP/IP",
      "Core Banking",
      "De-Coupling"
    ],
    "accent": "blue",
    "flow": [
      "Core Firm Banking",
      "TCP/IP Transition",
      "Remittance",
      "Linux Migration"
    ],
    "overview": "한국씨티은행 기업금융 시스템의 Core De-Coupling 프로젝트. BAU(Business As Usual, 일상적인 시스템 운영·유지보수)와 접근 제어 관리, Core Firm Banking 통신 구조의 TCP/IP 전환 및 X.25 제거, 외화송금 시스템의 Linux 환경 Migration을 수행.",
    "responsibilities": [
      [
        "Corporate Banking Operations",
        "기업금융 시스템 BAU 운영."
      ],
      [
        "Access Control",
        "기업금융 시스템 접근 제어 관리."
      ],
      [
        "Core Firm Banking Connectivity",
        "레거시 X.25 통신 방식 제거 및 TCP/IP(Transmission Control Protocol / Internet Protocol) 기반 전환."
      ],
      [
        "Remittance System Migration",
        "외화송금 시스템의 Linux 환경 Migration."
      ]
    ],
    "mapping": [
      [
        "Core Firm Banking",
        "X.25 → TCP/IP"
      ],
      [
        "Foreign Remittance",
        "Linux Migration"
      ],
      [
        "Application Technology",
        "Pro*C"
      ],
      [
        "Operations & Control",
        "BAU 운영 및 접근 제어"
      ]
    ],
    "evidence": "",
    "url": "",
    "note": "Core Firm Banking 통신 전환과 외화송금 시스템 Migration은 별도의 수행 범위이며, 개념도는 실제 연결 순서나 내부 시스템 구성을 나타내지 않음.",
    "sectionTitle": "CORE BANKING DE-COUPLING",
    "sectionDescription": "금융 IT 프로젝트의 설계 개발 운영 사례",
    "outcome": "레거시 의존성 제거 및 시스템 안정성·확장성 개선."
  }
];
export const projects:PortfolioProject[]=[...initialProjects.filter(p=>p.type==='Professional Experience'),...additionalProjects,...initialProjects.filter(p=>p.type!=='Professional Experience')];
export const professionalProjects=projects.filter(p=>p.type==='Professional Experience');
export const researchProjects=projects.filter(p=>p.type!=='Professional Experience');
