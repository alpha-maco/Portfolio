# Yoon Portfolio

금융 시스템 구축·전환 경험과 데이터 플랫폼 연구를 소개하는 포트폴리오 웹사이트입니다.
홈페이지와 10개의 프로젝트 상세 페이지로 구성되어 있으며, Next.js App Router,
React, TypeScript, Tailwind CSS를 사용합니다.

## 저장소와 운영 서비스

| 항목 | 값 |
| --- | --- |
| GitHub 저장소 | [alpha-maco/Portfolio](https://github.com/alpha-maco/Portfolio) |
| GitHub 기본 브랜치 | `main` |
| 운영 사이트 | [yoonpf.vercel.app](https://yoonpf.vercel.app) |
| 추가 운영 주소 | [mok-portfolio.vercel.app](https://mok-portfolio.vercel.app) |
| Vercel 프로젝트 | `jhyarchi-team-projects/mok-portfolio` |
| Vercel Production 브랜치 | `main` |

Vercel 프로젝트명은 기존 `mok-portfolio`를 유지합니다. 이 프로젝트의 Git 원본은
위 `Portfolio` 저장소이며, `main`에 Push하면 Production 배포가 자동 실행됩니다.

## 실행 환경

| 항목 | 로컬 기준 버전 | 프로젝트 허용 범위 |
| --- | --- | --- |
| Node.js | `22.23.5` (`.nvmrc`) | `22.x` |
| npm | `10.9.9` (`packageManager`) | `10.x` |

Vercel도 Node.js `22.x`를 사용합니다. `.npmrc`의 `engine-strict=true` 설정에 따라
지원하지 않는 Node.js/npm 버전에서는 의존성 설치가 거절됩니다.

정확한 의존성 버전은 `package-lock.json`으로 관리합니다. 새로 설치하거나
환경을 재구성할 때는 `npm ci`를 사용합니다.

## 로컬 실행

### 새로 내려받기

먼저 Node.js 22와 npm 10을 준비한 뒤 실행합니다.

```sh
git clone https://github.com/alpha-maco/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

개발 서버의 기본 주소는 [http://localhost:3000](http://localhost:3000)입니다.

### 기존 Windows 작업 폴더

현재 작업 폴더는 `E:\PortfolioWeb`입니다. 이 폴더에는 공식 SHA256 체크섬으로
검증한 프로젝트 전용 Node.js가 `.tools/` 아래 설치되어 있습니다.
다음 명령은 현재 PowerShell 세션의 실행 경로를 설정합니다.

```powershell
Set-Location E:\PortfolioWeb
$env:Path = "E:\PortfolioWeb\.tools\node-v22.23.5-win-x64;$env:Path"
node --version
npm --version
npm ci
npm run dev
```

`.tools/`는 Git에 포함되지 않으므로 다른 PC나 새 checkout에서는 Node.js를
별도로 설치해야 합니다. 시스템 기본 Node.js 설정은 변경하지 않았습니다.

### 프로덕션 빌드 확인

```sh
npm run build
npm start
```

이 프로젝트는 Next.js의 `.next` 빌드 출력을 사용합니다. 정적 export 방식은
사용하지 않습니다. 현재 애플리케이션 코드는 별도의 환경변수를 요구하지 않습니다.

## 주요 명령

| 명령 | 동작 |
| --- | --- |
| `npm ci` | lock 파일에 고정된 의존성 설치 |
| `npm run dev` | 이미지 생성·검증 후 개발 서버 시작 |
| `npm run build` | 이미지 생성·검증 후 프로덕션 빌드 및 TypeScript 검사 |
| `npm start` | 빌드된 프로덕션 서버 시작 |

## 프로젝트 구조와 수정 위치

```text
app/
  layout.tsx                    공통 헤더·푸터·메타데이터
  page.tsx                      홈페이지
  globals.css                   기본 스타일
  portfolio-layout.css          홈페이지 프로젝트 배치
  theme.css                     테마 스타일
  projects/[slug]/page.tsx      프로젝트 상세 페이지
  projects/[slug]/              증빙 자료·이미지·상세 컴포넌트
content/
  portfolio-expanded.ts         홈페이지·상세 페이지에 사용하는 프로젝트 목록 구성
  portfolio-updates.ts          기본 콘텐츠 연결
  portfolio.ts                  기본 프로젝트 콘텐츠
assets/elastic/                 원본 이미지 RGB 압축 데이터
scripts/prepare-elastic-images.cjs
                                이미지 복원 및 원본 픽셀 검사
public/images/elastic/          개발·빌드 시 생성되는 PNG
vercel.json                     Vercel 설치 명령 설정
```

프로젝트 설명과 표시 순서를 수정할 때는 `content/portfolio-expanded.ts` 및 연결된
콘텐츠 파일을 확인합니다. 상세 화면 구조는 `app/projects/[slug]/page.tsx`에서
관리합니다. 일부 증빙 이미지와 참고 링크는 외부 사이트에서 제공됩니다.

## 이미지와 생성 파일

`predev`와 `prebuild`가 이미지 복원 스크립트를 실행합니다. 이 스크립트는
`assets/elastic/*.rgb.zlib`에 보관한 네 개의 RGB 스트림에서 무손실 PNG를 생성하고,
원본 픽셀의 크기와 SHA1을 검사합니다.

생성된 `public/images/elastic/*.png`는 Git에 올리지 않습니다. 원본 PDF와 내부
시스템 도면도 저장소에 포함하지 않습니다.

다음 로컬 파일과 생성물은 `.gitignore`에서 제외합니다.

- `node_modules/`, `.next/`, `out/`
- `.env*` (`.env.example` 제외), `.vercel/`
- `.tools/`, `.recovery/`
- `next-env.d.ts`, TypeScript 빌드 캐시, 생성된 Elastic PNG

## GitHub와 Vercel 배포

1. 변경은 별도 작업 브랜치에서 진행합니다.
2. `npm ci`와 `npm run build`로 설치 및 빌드를 확인합니다.
3. 검토한 변경을 GitHub의 `main`에 반영합니다.
4. Vercel이 `vercel.json`의 `npm ci`로 설치하고 Production 빌드를 실행합니다.
5. 배포 상태가 `READY`인지, 배포 Git SHA가 GitHub `main`의 커밋과 같은지 확인합니다.
6. 운영 사이트에서 변경 결과를 확인합니다.

현재 Windows checkout의 로컬 작업 브랜치 `codex/initial-import`는 `origin/main`을
추적합니다. 이 폴더에서 작업 브랜치를 그대로 Push하려면 대상 브랜치를 명시합니다.

```sh
git push origin HEAD:main
```

위 명령은 운영 배포를 유발하므로 검토·빌드 확인을 마친 변경에 사용합니다.
Local, GitHub, Vercel의 소스 일치는 Git 커밋 SHA로 비교합니다. 로컬 전용 파일과
빌드 산출물은 이 비교에 포함하지 않습니다.

## 복원 이력

최초 커밋 `4dc8cd5`는 Vercel Production 배포
`dpl_EYdvRfebhQsxLBBcZjN6jjEtBFat`(2026-12-04 19:52:29 KST)에서 복원한
원본 소스 33개를 보존합니다. 모든 파일의 SHA1이 배포 원본 식별자와 일치했습니다.

복원 당시에는 연결된 Git 저장소와 lock 파일이 없었습니다. 이후 Node.js 22 설정과
의존성 lock 파일을 추가하고, 현재 `Portfolio` 저장소를 기존 Vercel 프로젝트에
연결했습니다. 과거 배포의 의존성 구성을 완전히 재현한 것으로 간주하지 않습니다.

복원·환경 정비 과정에서 프로덕션 빌드, TypeScript 검사, 페이지 11개와 생성 이미지
4개의 HTTP 응답을 확인했습니다. 상세 로컬 검증 기록은 Git에서 제외된 `.recovery/`에
보관합니다.
