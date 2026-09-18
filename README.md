# Template_02 · ONYU SEONGSU · 온유 성수

가상의 서울 성수동 오피스텔을 소개하는 로그인 없는 React 랜딩 홈페이지입니다. 실제 분양 사업이나 매물과 관계없는 포트폴리오·서버 배포용 샘플이며, 단지 정보와 건축 이미지는 샘플 콘텐츠입니다.

이 저장소만으로 개발·빌드·배포용 ZIP 생성을 할 수 있는 독립 프로젝트입니다. React 19, TypeScript, Vite를 사용합니다.

## 구성과 기능

- 조감도와 브랜드 소개, 단지 개요, 성수 생활권 개념도
- 29A·39B·49C 타입 전환, 타입 비교, 평면도 확대와 이미지 다운로드
- 조감도·인테리어 갤러리와 이미지 확대
- 입력값 검증과 완료 화면을 갖춘 방문 예약 데모
- 모바일 메뉴와 하단 예약 버튼, 반응형 레이아웃, 키보드로 이용할 수 있는 타입 탭과 모달

## 이미지 출처

조감도 1장, 인테리어 1장과 타입별 평면도 3장은 Codex 내장 `image_gen` 도구로 2026-09-18에 새로 생성했습니다. 외부 부동산이나 실제 분양 자료의 이미지를 사용하지 않았습니다. 사이트는 `public/images/*.webp`의 최적화된 이미지 5장(합계 약 770 KiB)을 사용하므로 실행 시 이미지 생성 API나 별도 자격 증명이 필요하지 않습니다.

- [조감도·인테리어 생성 기록](./asset-prompts-architecture.md): 정확한 생성 프롬프트, 내장 도구의 원본 출력 경로, 확인 기록
- [평면도 생성 기록](./asset-prompts-plans.md): 타입별 정확한 생성 프롬프트, 원본 출력 경로, 확인 기록

위 생성 기록도 소스 ZIP에 포함됩니다. PNG 원본은 저장소의 `artwork/originals/*.png`에 보관하며 배포 용량을 줄이기 위해 ZIP에는 포함하지 않습니다. 기록의 원본 출력 경로는 제작 시 출처를 추적하기 위한 정보이며 사이트 실행에 필요하지 않습니다. 평면 이미지는 공간 분위기를 표현한 가상 개념도이고 면적·구조·시공 정확성을 보장하는 도면이 아닙니다.

## 로컬 실행

Node.js 22.12 이상과 npm을 사용합니다. 자체 호스팅 플랫폼에서는 Node 22로 빌드하도록 설정되어 있습니다.

```bash
git clone https://github.com/creatorjun/Template_02.git
cd Template_02
npm ci
npm run dev
```

이미 복제된 폴더에서 작업하는 경우 해당 폴더에서 `npm ci`부터 실행합니다. `npm run dev`와 `npm run preview`를 실행하면 기본 브라우저에서 사이트가 자동으로 열립니다. 개발·미리보기 기본 주소는 `http://127.0.0.1:8082`입니다. 프로덕션 결과 확인:

```bash
npm run build
npm run preview
```

이 프로젝트는 서버 API, 데이터베이스, 인증 환경변수 없이 실행됩니다. 문의·예약 UI는 데모이며 실제 상담 신청을 저장하거나 전송하지 않습니다. 실제 운영 시에는 사업 정보 및 문의 처리 방식을 교체해야 합니다.

## 서버 업로드용 ZIP 만들기

```bash
npm run package
```

이 명령은 프로덕션 빌드 후 다음 파일을 `artifacts/`에 만듭니다.

| 파일 | 용도 |
| --- | --- |
| `onyu-seongsu-source.zip` | 자체 호스팅 플랫폼에서 Node 22 + npm으로 재빌드하는 React/Vite 소스 |
| `onyu-seongsu-static.zip` | 완성된 `dist/`의 정적 파일. 서버에서 npm 빌드 없이 배포 |
| `SHA256SUMS.txt` | 두 ZIP 파일의 SHA-256 체크섬 |

추가 압축 도구나 Python 설치는 필요 없습니다. 소스 ZIP에는 `package-lock.json`, 소스, 설정, WebP 이미지와 생성 기록이 포함되며 `node_modules/`, `dist/`, `artifacts/`, `artwork/`의 PNG 원본, Git 기록과 환경 파일은 제외됩니다. 두 ZIP 모두 압축 루트에 `index.html`이 위치합니다.

## 자체 호스팅 플랫폼에 올리기

1. 플랫폼 관리자에서 새 사이트를 만듭니다. 예시 이름: `온유 성수`, slug: `onyu-seongsu`.
2. 사이트의 **소스 업로드**에서 ZIP 하나를 선택해 업로드합니다. 빠르게 배포하려면 `onyu-seongsu-static.zip`, 서버의 React 빌드를 함께 확인하려면 `onyu-seongsu-source.zip`을 사용합니다.
3. ZIP 검사가 통과하면 배포를 생성합니다. 소스 ZIP은 `vite`, 정적 ZIP은 `static` 유형으로 자동 감지됩니다.
4. 사용할 도메인을 등록하고 플랫폼이 안내하는 DNS를 설정합니다. 도메인·HTTPS 및 배포 준비가 완료되면 연결한 도메인에서 확인합니다.

사이트 ZIP 업로드를 지원하는 자체 호스팅 플랫폼의 빌드 계약에 맞춘 설정:

| 항목 | 값 |
| --- | --- |
| 런타임 | Node.js 22 |
| 패키지 관리자 | npm, `package-lock.json` 포함 |
| 서버 설치 명령 | `npm ci --no-audit --no-fund` (플랫폼 고정값) |
| 서버 빌드 명령 | `npm run build` (플랫폼 고정값) |
| 빌드 결과 | `dist/` |
| Vite base | `./` |
| SPA fallback | `false` — 단일 페이지의 해시 앵커 이동 |
| 로그인·API·환경변수 | 필요 없음 |

`platform.json`은 해당 서버의 허용 스키마에 맞춘 입력 메타데이터입니다. 정적 ZIP은 `kind: "static"`인 메타데이터를 별도로 넣습니다. 소스 ZIP의 `node_major: 22` 및 `kind: "vite"`는 정적 ZIP에 복사하지 않습니다.

일반 정적 웹 서버를 사용하는 경우에는 `npm run build` 후 `dist/` 안의 파일을 게시하면 됩니다. 별도의 Node 서버나 백엔드 프로세스가 필요하지 않습니다.

## 수정할 위치

- `src/`: React 화면과 스타일
- `public/`: 로컬 이미지 등 정적 에셋
- `artwork/originals/`: AI 생성 PNG 원본 보관, 업로드 ZIP 제외
- `platform.json`: 자체 호스팅 플랫폼 입력 정보
- `scripts/package.mjs`: 재현 가능한 업로드 ZIP 생성

이미지·단지 소개를 변경한 뒤에는 `npm run package`를 다시 실행해 새 ZIP을 만드세요. 실제 분양 자료로 사용하려면 가상의 수치·위치·이미지를 검증된 사업 자료로 교체해야 합니다.
