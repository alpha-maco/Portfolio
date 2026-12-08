import PublicImageCard,{type PublicImage} from './public-image-card';
import './public-project-evidence.css';

type Source={name:string;url:string};
type Evidence={title:string;intro:string;facts:string[][];images:PublicImage[];sources:Source[];detail?:string;detailTitle?:string;table?:{headers:string[];rows:string[][]}};
const publicData:Record<string,Evidence>={
  "krx-exture": {
    "title": "Trading Architecture & Performance Evidence",
    "intro": "코스콤 및 한국거래소 공개 자료에 기반한 매매체결 시스템의 구축 결과 및 기술·성능 자료.",
    "facts": [
      [
        "EXTURE 가동",
        "2009.03"
      ],
      [
        "EXTURE+ 가동",
        "2014.03"
      ],
      [
        "시장 통합",
        "유가증권·코스닥·선물 등 3개 시장 통합"
      ],
      [
        "처리량",
        "250 TPS → 20,000 TPS 이상"
      ],
      [
        "호가 처리",
        "20,000 μs → 70 μs 이하"
      ],
      [
        "전체 처리용량",
        "4,000만 건 → 초기 1억 건 (확장 가능)"
      ]
    ],
    "images": [
      {
        "title": "Capital Market IT Systems",
        "src": "https://www.koscom.co.kr/portal/images/capital/img_040101.gif",
        "source": "KOSCOM · 자본시장 IT 서비스",
        "sourceUrl": "https://www.koscom.co.kr/portal/main/contents.do?menuNo=200294",
        "description": "투자자·금융투자회사·EXTURE+ 매매체결·시세정보 분배·예탁결제 간 연결 구조.",
        "wide": true
      },
      {
        "title": "EXTURE / EXTURE+ Technology Comparison",
        "src": "https://koscom.co.kr/portal/images/capital/img_030501.gif",
        "source": "KOSCOM · EXTURE+ 구현사례",
        "sourceUrl": "https://koscom.co.kr/portal/main/contents.do?menuNo=200430",
        "description": "거래처리 방식, 개발 프레임워크, 저장장치, 메시지 통신, 이중화, OS 및 네트워크 비교."
      },
      {
        "title": "High-Speed Trading Architecture",
        "src": "https://koscom.co.kr/portal/images/capital/img_030502.gif",
        "source": "KOSCOM · EXTURE+ 구현사례",
        "sourceUrl": "https://koscom.co.kr/portal/main/contents.do?menuNo=200430",
        "description": "매칭엔진과 채널, 프레임워크, 메시지 미들웨어, DB 및 인프라 계층 구성."
      },
      {
        "title": "EXTURE / EXTURE+ Performance Comparison",
        "src": "https://www.koscom.co.kr/crosseditor/binary/images/000027/%5B3-8%5Dimg_020201_01.png",
        "source": "KOSCOM · KRX Trading System",
        "sourceUrl": "https://www.koscom.co.kr/eng/main/contents.do?menuNo=300005",
        "description": "초당 처리량 80배 및 호가처리 지연시간 약 285배 단축 (코스콤 서비스 공개 지표)."
      },
      {
        "title": "Low-Latency Trading Performance",
        "src": "https://koscom.co.kr/portal/images/capital/img_030503.gif",
        "source": "KOSCOM · EXTURE+ 구현사례",
        "sourceUrl": "https://koscom.co.kr/portal/main/contents.do?menuNo=200430",
        "description": "거래소별 지연시간 및 시장 시스템 처리 성능에 관한 공개 비교 자료."
      }
    ],
    "sources": [
      {
        "name": "코스콤 · 자본시장 IT 서비스 및 시장 구조",
        "url": "https://www.koscom.co.kr/portal/main/contents.do?menuNo=200294"
      },
      {
        "name": "코스콤 · EXTURE+ 기술·구성도·성능",
        "url": "https://koscom.co.kr/portal/main/contents.do?menuNo=200430"
      },
      {
        "name": "코스콤 · KRX Trading System (영문 성능 자료)",
        "url": "https://www.koscom.co.kr/eng/main/contents.do?menuNo=300005"
      },
      {
        "name": "코스콤 · 매매체결시스템 변천사",
        "url": "https://www.koscom.co.kr/portal/bbs/B0000037/view.do?menuNo=200433&nttId=705"
      },
      {
        "name": "한국거래소 · Bond Market / Exture+ 플랫폼",
        "url": "https://global.krx.co.kr/contents/GLB/02/0201/0201020000/GLB0201020000.jsp"
      }
    ],
    "detailTitle": "Architecture & Infrastructure",
    "detail": "매매체결과 초고속 송수신에는 자체 개발한 멀티스레드 매칭 프레임워크, RDMA/LDMA 메시징 및 In-Memory DB를 적용. 일반 업무에는 시장 프레임워크, 상용 미들웨어와 RDBMS를 활용. 서울·부산 데이터센터의 상호 백업 체계를 갖춘 거래소 시스템.",
    "table": {
      "headers": [
        "Technology",
        "EXTURE",
        "EXTURE+"
      ],
      "rows": [
        [
          "Transaction Processing",
          "Synchronous",
          "Asynchronous"
        ],
        [
          "Framework",
          "Multi-Process",
          "Multi-Thread"
        ],
        [
          "Database",
          "RDBMS",
          "In-Memory DB / RDBMS"
        ],
        [
          "Messaging Middleware",
          "Disk Queue",
          "RDMA / LDMA"
        ],
        [
          "Development Language",
          "C",
          "C / C++"
        ],
        [
          "High Availability",
          "Disk Sharing",
          "Message Sharing"
        ],
        [
          "OS / Hardware",
          "Unix / Unix Server",
          "Linux / x86"
        ],
        [
          "Network",
          "1GE",
          "10GE / InfiniBand"
        ]
      ]
    }
  },
  "woori-next-generation": {
    "title": "WINI & WiBee Digital Banking Evidence",
    "intro": "우리은행 차세대 전산시스템 WINI의 구축 결과 및 위비뱅크 서비스 공개 자료.",
    "facts": [
      [
        "시스템명",
        "WINI · Woori Innovative New Infra"
      ],
      [
        "전체 사업 규모",
        "약 3,000억원"
      ],
      [
        "투입 인력",
        "약 1,000명"
      ],
      [
        "가동일",
        "2018.05.08"
      ],
      [
        "주전산기 전환",
        "IBM Mainframe → Unix"
      ],
      [
        "주사업자",
        "SK C&C"
      ],
      [
        "위비뱅크 출범",
        "2015.05.26"
      ],
      [
        "2017 사업 방향",
        "차세대 대응개발·위비 플랫폼 확대·디지털 채널"
      ]
    ],
    "images": [
      {
        "title": "WiBee Bank · Official Service",
        "src": "https://ssmt.wooribank.com/img/smart/wbl_01.png",
        "source": "우리은행 · 위비뱅크 공식 서비스 소개",
        "sourceUrl": "https://ssmt.wooribank.com/smart/web/wbl.jsp",
        "description": "위비뱅크 모바일 금융서비스의 공식 소개 이미지."
      },
      {
        "title": "WiBee Bank / One-Touch Banking",
        "src": "https://image.chosun.com/sitedata/image/201902/22/2019022201706_0.jpg",
        "source": "조선비즈 · 2019.02.22",
        "sourceUrl": "https://cbiz.chosun.com/svc/bulletin/bulletin_art.html?contid=2019022201723",
        "description": "위비뱅크와 우리은행 모바일뱅킹의 공개 서비스 화면 (2019.02.22)."
      },
      {
        "title": "WINI Go-Live Notice",
        "src": "https://cfnimage.commutil.kr/phpwas/restmb_allidxmake.php?idx=3&nmt=18&pp=002&simg=2018050811071906263179ad4390721119653243.jpg",
        "source": "한국금융신문 · 2018.05.08",
        "sourceUrl": "https://www.fntimes.com/html/view.php?ud=201805081105145226179ad43907_18",
        "description": "차세대 시스템 가동 당일 명동 본점 안내판."
      }
    ],
    "sources": [
      {
        "name": "우리금융그룹 · WINI 구축 및 가동 연혁",
        "url": "https://www.woorifg.com/kor/company/introduce/history/contentsid/219/index.do"
      },
      {
        "name": "우리은행 · 위비뱅크 공식 소개",
        "url": "https://ssmt.wooribank.com/smart/web/wbl.jsp"
      },
      {
        "name": "i-Award Korea · 위비뱅크 2017 등록 자료",
        "url": "https://www.i-award.or.kr/Smart/Assess/FinalCandidateView_Pre.aspx?REG_SEQNO=7350"
      },
      {
        "name": "조선비즈 · 모바일·텔레뱅킹 개편 및 앱 화면 (2018.12.14)",
        "url": "https://biz.chosun.com/site/data/html_dir/2018/12/14/2018121401517.html"
      },
      {
        "name": "한국금융신문 · WINI 가동 및 안내판 사진 (2018.05.08)",
        "url": "https://www.fntimes.com/html/view.php?ud=201805081105145226179ad43907_18"
      },
      {
        "name": "전자신문 · 차세대 주전산 개발 현장 및 종합상황실 사진 (2018.05.08)",
        "url": "https://www.etnews.com/20180508000364"
      },
      {
        "name": "서울신문 · 차세대 전산시스템 교체 (2018.05.09)",
        "url": "https://www.seoul.co.kr/news/economy/finance/2018/05/09/20180509022018"
      },
      {
        "name": "아시아경제 · WINI 고객 통합 화면 (2018.05.08)",
        "url": "https://view.asiae.co.kr/news/view.htm?idxno=2018050810404304833"
      }
    ],
    "detailTitle": "WINI Project Context",
    "detail": "2016년 3월 공식 개발에 착수한 전행 차세대 사업은 Mainframe에서 Unix로 주전산 환경을 전환하고, 온·오프라인 및 모바일 채널을 연결하는 옴니채널 인프라를 구축했다. 고객 정보 통합 단말, 맞춤형 금융상품 추천, 웹로그 분석 등의 전행 사업 범위가 보도되었다. 2017년 위비뱅크 스마트앱어워드 등록 자료 및 2018년 말 모바일·텔레뱅킹 개편 기사도 함께 참고."
  },
  "mirae-asset-life-ifrs9": {
    "title": "IFRS9 Accounting & Financial Reporting Evidence",
    "intro": "IFRS9 금융상품 분류·측정 및 미래에셋생명의 회계기준 적용과 재무실적 공개 자료.",
    "facts": [
      [
        "시스템 구축 보도",
        "2017.04.26"
      ],
      [
        "공개된 구축사",
        "아시아나IDT 자체 개발 IFRS9 패키지"
      ],
      [
        "개인 수행 업무",
        "FAMS 개발 · DB설계 · SAP I/F"
      ],
      [
        "회계기준",
        "금융상품 분류·측정 및 손상 인식"
      ]
    ],
    "images": [
      {
        "title": "IFRS9 Classification & Measurement",
        "src": "https://image.thebell.co.kr/news/photo/2018/05/02/2018050201000015800000942.jpg",
        "source": "더벨 · 2018.05.04 (한국회계기준원 자료)",
        "sourceUrl": "https://m.thebell.co.kr/m/newsview.asp?newskey=201805020100001580000094&svccode=",
        "description": "AC·FVOCI·FVPL 금융상품 분류 및 측정 흐름도. 한국회계기준원의 회계기준 설명 자료 (더벨 기사 수록).",
        "wide": true
      },
      {
        "title": "Financial Results after IFRS17 / IFRS9 Adoption",
        "src": "https://file.newswire.co.kr/data/datafile2/thumb_640/2023/05/31017998_20230523092729_5836478289.jpg",
        "source": "미래에셋생명 제공 · 뉴스와이어 (2023.05.23)",
        "sourceUrl": "https://www.newswire.co.kr/newsRead.php?no=967363",
        "description": "2022년 1분기와 2023년 1분기 보험·투자·기타손익 및 세전손익 비교.",
        "wide": true
      }
    ],
    "sources": [
      {
        "name": "아주경제 · 아시아나IDT IFRS 시스템 구축 보도 (2017.04.26)",
        "url": "https://www.ajunews.com/view/20170426152952300"
      },
      {
        "name": "뉴스웨이 · 미래에셋생명 IFRS9 구축 (2017.04.26)",
        "url": "https://www.newsway.co.kr/news/view?ud=2017042613323106976"
      },
      {
        "name": "더벨 · IFRS9 금융상품 분류·측정 관련 기사",
        "url": "https://m.thebell.co.kr/m/newsview.asp?newskey=201805020100001580000094&svccode="
      },
      {
        "name": "미래에셋생명 · 2023년 1분기 실적 보도자료",
        "url": "https://www.newswire.co.kr/newsRead.php?no=967363"
      },
      {
        "name": "미래에셋생명 · 공식 회사/IR 소개",
        "url": "https://life.miraeasset.com/micro/company/index.do"
      }
    ],
    "detailTitle": "Accounting System Context",
    "detail": "2017년 4월 공개 기사에서 미래에셋생명의 IFRS9 시스템 구축이 확인된다. 2023년 재무자료에는 IFRS17·IFRS9 병행 적용 이후의 실적이 공개되어 있다.",
    "table": {
      "headers": [
        "IFRS9 classification",
        "Measurement concept"
      ],
      "rows": [
        [
          "AC (Amortised Cost)",
          "상각후원가"
        ],
        [
          "FVOCI",
          "기타포괄손익-공정가치 측정"
        ],
        [
          "FVPL",
          "당기손익-공정가치 측정"
        ]
      ]
    }
  },
  "kdb-next-generation": {
    "title": "Next-Generation Banking & KDB Digital Square Evidence",
    "intro": "산업은행 차세대 전산시스템 가동 및 하남 IT센터 구축 결과에 관한 공개 자료.",
    "facts": [
      [
        "차세대 사업 규모",
        "약 2,120억원 (계획 당시 보도)"
      ],
      [
        "개발 범위",
        "168개 단위업무 중 156개 시스템"
      ],
      [
        "시스템 가동",
        "2019.05.07"
      ],
      [
        "IT센터 준공식",
        "2019.09.24"
      ],
      [
        "연면적",
        "57,929.62㎡"
      ],
      [
        "규모",
        "지상 9층 / 지하 3층"
      ],
      [
        "주사업자",
        "SK C&C 컨소시엄"
      ]
    ],
    "images": [
      {
        "title": "KDB Digital Square · Main Entrance",
        "src": "https://m.haeahn.com/upload/prjctmain/20200420165359623617.jpg",
        "source": "해안건축 · KDB Digital Square",
        "sourceUrl": "https://www.haeahn.com/ko/project/detail.do?prjctSeq=2658",
        "description": "2019년 준공한 하남 IT센터의 정문 및 외관."
      },
      {
        "title": "KDB Digital Square · Exterior",
        "src": "https://www.haeahn.com/upload/prjctmain/20200420165359603606.jpg",
        "source": "해안건축 · KDB Digital Square",
        "sourceUrl": "https://www.haeahn.com/ko/project/detail.do?prjctSeq=2659",
        "description": "실제 준공된 전산동 및 업무시설 전경."
      },
      {
        "title": "KDB Digital Square · Completion Ceremony",
        "src": "https://cdn.imweb.me/thumbnail/20220103/4ce795e0d7482.png",
        "source": "하남일보 · 2019년 준공식 기록 사진",
        "sourceUrl": "https://arihanam.com/hanamilbo/?bmode=view&idx=9308428",
        "description": "2019년 9월 24일 디지털스퀘어 준공식 사진. 이후 기사에 재수록된 자료."
      }
    ],
    "sources": [
      {
        "name": "해안건축 · KDB Digital Square 준공 프로젝트 및 사진",
        "url": "https://www.haeahn.com/ko/project/detail.do?prjctSeq=2658"
      },
      {
        "name": "하남시 · 산업은행 IT센터 준공식 공식 보도자료 (2019.09.25)",
        "url": "https://www.hanam.go.kr/www/selectBbsNttView.do?bbsNo=1164&integrDeptCode=&key=10221&nttNo=159389&pageIndex=596&searchCnd=all&searchCtgry=&searchKrwd=&selectPageUnit="
      },
      {
        "name": "BI KOREA · 차세대 사업범위, 예산 및 구성 그림",
        "url": "https://m.bikorea.net/news/articleView.html?idxno=16122"
      },
      {
        "name": "BI KOREA · 차세대 가동 현황 (2019.05.08)",
        "url": "https://m.bikorea.net/news/articleView.html?idxno=23400"
      },
      {
        "name": "연합뉴스 · SK C&C 우선협상 선정 (2016.12.01)",
        "url": "https://www.yna.co.kr/view/AKR20161201137500017"
      }
    ],
    "detailTitle": "Go-Live & Data Center",
    "detail": "2019년 5월 7일 차세대 대고객 서비스 가동 당일 코어뱅킹 약 400만 건과 전자금융 약 5만 건이 처리됐다는 보도가 있다. 하남 IT센터는 친환경 데이터센터와 업무시설을 포함하며 2019년 9월 준공식이 열렸다. 수치는 전행 사업 결과에 대한 당시 공개 자료.",
    "table": {
      "headers": [
        "사업 범위",
        "단위업무 수"
      ],
      "rows": [
        [
          "신규 / 재구축",
          "117"
        ],
        [
          "부분 재개발",
          "11"
        ],
        [
          "대응 개발",
          "28"
        ],
        [
          "유지",
          "12"
        ]
      ]
    }
  }
};

export default function PublicProjectEvidence({slug}:{slug:string}){const p=publicData[slug];if(!p)return null;return <section className="detail-section public-evidence" id="public-project-evidence"><p className="eyebrow dark">05 / PORTFOLIO EVIDENCE</p><h2>{p.title}</h2><p className="lead">{p.intro}</p><dl className="public-facts">{p.facts.map(([key,val])=><div key={key}><dt>{key}</dt><dd>{val}</dd></div>)}</dl><div className="public-gallery">{p.images.map(image=><PublicImageCard key={image.title} image={image}/>)}</div>{p.table&&<div className="public-comparison"><h3>{slug==='krx-exture'?'EXTURE vs EXTURE+':slug==='mirae-asset-life-ifrs9'?'Financial Asset Classification':'Development Scope'}</h3><div className="public-table-wrap"><table><thead><tr>{p.table.headers.map(label=><th key={label}>{label}</th>)}</tr></thead><tbody>{p.table.rows.map(row=><tr key={row[0]}>{row.map((value,i)=><td key={i}>{value}</td>)}</tr>)}</tbody></table></div></div>}{p.detail&&<div className="public-context"><h3>{p.detailTitle}</h3><p>{p.detail}</p></div>}<div className="public-references"><h3>Public References</h3>{p.sources.map(s=><a key={s.url} className="text-link" href={s.url} target="_blank" rel="noopener noreferrer">{s.name} ↗</a>)}</div><p className="muted public-credit">이미지는 각 원출처의 공개 자료를 참조하며, 클릭 시 원본을 새 탭에서 열람. 외부 이미지가 로드되지 않는 경우 원출처 링크로 확인할 수 있음.</p></section>}
