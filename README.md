# 분석 어시스턴트 UI (chat-web)

Figma 시안을 바탕으로 만든 **AI 분석 어시스턴트 웹 화면**입니다. 질문을 입력하는 홈, 첨부 데이터로 보고서용 그래프를 제안하는 채팅, 지금까지 만든 그래프를 찾는 검색 화면으로 구성됩니다. 데이터는 모두 목업이며 백엔드 연동은 없습니다.

| 홈 | 채팅 (보고서 제안) | 검색 결과 |
|---|---|---|
| ![홈](docs/screenshots/pc-01-home.png) | ![채팅](docs/screenshots/pc-02-chat.png) | ![검색](docs/screenshots/pc-05-search-results.png) |

## 기술 스택

- React 18 + TypeScript 5.6 + Vite 5
- CSS Modules + CSS 변수 디자인 토큰 (Figma Variables와 같은 이름)
- 아이콘 `lucide-react`, 폰트 Asta Sans (Google Fonts)
- 차트는 라이브러리 없이 데이터 기반 SVG로 구현

## 실행 방법

필요: Node.js 18 이상 (검증은 Node 26.14 / npm 11.21에서 진행)

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # 타입 체크 + 프로덕션 빌드 (dist/)
npm run preview   # 빌드 결과 미리보기
```

## 웹 배포 (GitHub Pages)

`main`에 push하면 [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)이 빌드해서 GitHub Pages에 올립니다.

- 주소: https://wavyoffbeat.github.io/bootcamp_Adv/
- 최초 1회 설정: 저장소 **Settings → Pages → Build and deployment → Source: GitHub Actions**
- 빌드는 상대 경로(`base: './'`)와 hash 라우팅을 써서 하위 경로에서도 별도 서버 설정 없이 동작합니다.
- 저장소의 `index.html`을 직접 열면 빈 화면이 나옵니다. 위 주소나 `npm run dev`로 확인하세요.

## 화면 (hash 라우팅)

| 경로 | 화면 | Figma 프레임 |
|---|---|---|
| `#/` | 홈 — 추천 질문 카드, 질문 입력창 | `light/AImain` |
| `#/chat` | 채팅 — 파일 첨부 대화, 요약 수치, 차트 4종 제안 | `light/AIchat-CreditReport` |
| `#/search` | 검색 — 기본·드롭다운·결과·결과 없음·로딩·오류 | `light/Search-01 … 07` |

목업 검색 동작: 띄어쓰기 단위 단어가 모두 들어간 그래프를 찾습니다. `가동률` → 결과 9건, 없는 단어 → 결과 없음, `오류`/`error` 포함 → 오류 상태(분석 엔진 연결 끊김).

## 폴더 구조

```
├─ src/
│  ├─ app/          전역 상태(엔진 연결·테마), hash 라우터
│  ├─ assets/       로고 SVG
│  ├─ components/   Button, Dropdown, Composer, PromptCard, Sidebar, SystemControls,
│  │  │             ChartSuggestionCard, StateMessage, AppLayout, Icon, Logo
│  │  └─ charts/    BarChart, LineChart, DonutChart, StackedBarChart
│  ├─ data/         목업 데이터
│  ├─ pages/        HomePage, ChatPage, SearchPage
│  └─ styles/       tokens.css(디자인 토큰), global.css
├─ public/          favicon
├─ design/          Figma 원본 프레임 스크린샷과 리소스 안내
└─ docs/
   ├─ prompts/      단계별 요청 프롬프트 (1 조사 · 2 구현 · 3 검증 · 4 업로드)
   ├─ reports/      작업 보고서, Figma 조사 결과, 검증 결과
   └─ screenshots/  검증용 화면 캡처 (PC 1440px `pc-*`, 모바일 375px `mo-*`)
```

## 작업 과정 문서

| 단계 | 프롬프트 | 결과 |
|---|---|---|
| 1. Figma 조사 | [docs/prompts/01-research.md](docs/prompts/01-research.md) | [docs/reports/01-figma-research.md](docs/reports/01-figma-research.md) |
| 2. 구현 | [docs/prompts/02-implementation.md](docs/prompts/02-implementation.md) | `src/` |
| 3. 검증 | [docs/prompts/03-verification.md](docs/prompts/03-verification.md) | [docs/reports/02-verification.md](docs/reports/02-verification.md) |
| 4. GitHub 업로드 | [docs/prompts/04-github-upload.md](docs/prompts/04-github-upload.md) | 이 저장소 |
| 전체 요약 | | [docs/reports/00-work-report.md](docs/reports/00-work-report.md) |

## 구현 규칙

- 색·간격·반경·타이포는 `src/styles/tokens.css`의 CSS 변수만 사용합니다.
- 아이콘은 `<Icon as={...} />`로 씁니다 (14px, 선 두께 1px).
- 반응형: ≤860px 카드 2열·차트 카드 1열, ≤768px 사이드바 → 상단 바, ≤640px 검색 바 줄바꿈, ≤560px 요약 카드 1열.
- 다크 모드: 토글 UI만 동작합니다 (Figma에 다크 토큰이 아직 없음).

## 알려진 제한

- AI 응답·검색·파일 업로드는 목업입니다 (서버 없음).
- 가이드·채팅 목록 화면은 Figma에 없어 링크만 있습니다.
- 검증 결과 남은 Warning·미검증 항목은 [검증 결과](docs/reports/02-verification.md) 11–12장을 참고하세요.
