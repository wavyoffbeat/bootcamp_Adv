# Figma 디자인 조사 결과

- 조사일: 2026-12-01
- 대상 파일: `RhLtguEHZKRGEbKpZ8hR8V` (파일명 "김주영")
- 조사 도구: Figma MCP (`get_metadata`, `get_variable_defs`, `get_design_context`, `get_screenshot`, `get_libraries`)
- 상태: **조사 완료 / 구현 미착수 / 승인 대기**

---

## 0. 파일 구성

| 페이지 | 프레임(노드 ID) | 크기 | 용도 |
|---|---|---|---|
| Page 1 | `light/AImain` (2004:78) | 1440×1024 | AI 채팅 시작(홈) 화면 |
| Page 1 | `light/AIchat-CreditReport` (2012:325) | 1440×1342 | 대화 진행 화면 (파일 첨부 → 차트 4종 제안) |
| Page 1 | 컴포넌트 시트 (x≥1890) | – | Icon, Button, Card, Status, Field, Toggle, Menu, Chart 등 |
| 검색 | `light/Search-01-Default` (2007:401) | 1440×1024 | 검색 기본 |
| 검색 | `light/Search-02-Category-Open` (2007:590) | 1440×1024 | 도메인 드롭다운 열림 |
| 검색 | `light/Search-03-Filter-Open` (2007:784) | 1440×1024 | 유형 필터 드롭다운 열림 |
| 검색 | `light/Search-04-Results` (2007:978) | 1440×1024 | 결과 8건 + 더 보기 |
| 검색 | `light/Search-05-No-Results` (2008:726) | 1440×1024 | 결과 없음 |
| 검색 | `light/Search-06-Loading` (2008:894) | 1440×1024 | 로딩(스켈레톤 텍스트) |
| 검색 | `light/Search-07-Error` (2008:1049) | 1440×1024 | 엔진 연결 끊김 오류 |

- 모든 화면은 **light 테마, 데스크톱 1440 폭**만 존재.
- 외부 라이브러리 연결 없음 (`libraries_added_to_file: []`) — 변수/컴포넌트 모두 파일 로컬.

---

## 1. 레이아웃 · 그리드 · 컬러 · 폰트 · 간격 · 컴포넌트

### 1-1. 레이아웃

```
┌──────┬───────────────────────────────────────────────┐
│Side  │                          [● 엔진상태][☀ 토글] │ ← System Controls (top:20, right:12)
│bar   │                                               │
│76px  │        ┌──── Content 756px ────┐              │
│(고정)│        │ Heading / Cards / ... │              │ ← x=380 = 사이드바 제외 영역 중앙
│      │        │ Composer (756×158)    │              │
│      │        └───────────────────────┘              │
│      │              Disclaimer (중앙)                │
└──────┴───────────────────────────────────────────────┘
```

- **Sidebar**: 폭 76, 흰 배경, 우측 1px `border-neutral-secondary`, 상단 패딩 25, 세로 gap 15. 로고(34×34, r12, 검정) + 네비 아이콘 3개(가이드/채팅 목록/검색, 28×28 원형 버튼). 하단에 숨김 처리된 아이콘·아바타(32px) 존재.
- **본문 컬럼**: 고정 폭 756px, 사이드바 제외 영역에서 가로 중앙 (76 + (1364−756)/2 = 380).
- **세로 위치**: 홈은 Content y=245(시각적 중앙 정렬 추정), 검색은 y=140, 채팅은 헤더 y=24 / 스레드 y=96 / 컴포저 하단 고정(스레드 아래 40px).
- **System Controls**: 우상단, 엔진 상태(점 + 텍스트) + 테마 토글(60×28).

### 1-2. 그리드 (Figma Layout Grid 스타일은 정의되지 않음 — Auto Layout 기반)

| 영역 | 열 | 아이템 폭 | gap |
|---|---|---|---|
| 프롬프트 카드(홈) | 4 | 180 (flex 1) | 12 |
| 최근 그래프/검색 결과 카드 | 4 | 181.5 (flex 1) | 10 (행 간 10) |
| 요약 Stat 카드(채팅) | 3 | 244 (flex 1) | 12 |
| 차트 제안 카드(채팅) | 2 | ~370 | 16 (행 간 16) |
| 키워드 칩 | 가로 나열(Hug) | 가변 | 10 |

### 1-3. 컬러 토큰 (Figma Variables, light 값만 확인)

| 토큰 | 값 | 사용처 |
|---|---|---|
| `surface-neutral-primary` | `#F4F6F9` | 페이지 배경 |
| `surface-neutral-secondary` | `#FFFFFF` | 카드·사이드바·컴포저 |
| `surface-neutral-tertiary` | `#F1F4F8` | 스코프 칩, 차트 프리뷰 배경 |
| `surface-neutral-strong` | `#6A6E72` | 토글 트랙 |
| `surface-neutral-inverse` | `#1A1A1A` | 로고, 사용자 말풍선 |
| `surface-brand-primary` | `#5B3FE8` | 주 버튼, 전송, 강조 수치, 차트 |
| `surface-success-primary` | `#2E7D51` | 엔진 연결됨 점 |
| `foreground-neutral-primary` | `#1C1C1C` | 제목·본문 |
| `foreground-neutral-secondary` | `#6A6E72` | 보조 텍스트 |
| `foreground-neutral-tertiary` | `#A2A4A7` | 플레이스홀더·캡션 |
| `foreground-neutral-inverse` | `#FFFFFF` | 말풍선 텍스트 |
| `foreground-primary-gradation-highlight-from/to` | `#A13D99 → #7042DB` | "이승연님" 그라데이션 텍스트 |
| `foreground-primary-gradation-heading-from/via/to` | `#121212 → #241C52 → #5733EB` | "무엇이 궁금하신가요?" 그라데이션 |
| `border-neutral-primary` | `#DAE3EF` | 카드·컴포저 테두리 |
| `border-neutral-secondary` | `#EAEAEA` | 사이드바·차트 카드·그리드선 |
| `border-neutral-strong` | `#C2CDDD` | 강조 테두리 |
| `icon-neutral-secondary` | `#6A6E72` | 기본 아이콘 |
| `icon-neutral-inverse` | `#FFFFFF` | 브랜드 버튼 위 아이콘 |
| `icon-neutral-on-strong` | `#F1F4F8` | 토글 위 아이콘 |
| Effect `Elevation/Raised/Small` | `0 1px 3px #00000038` | 토글 노브 등 |

- 차트 보조색: 브랜드색 opacity 28% (막대), 마젠타 계열(`#A13D99` 추정), 연보라, 연회색 — **차트 전용 팔레트 토큰은 없음**.
- 추천 태그: 브랜드색 12% 틴트 배경 + 브랜드색 텍스트.

### 1-4. 폰트 (Text Styles)

| 스타일 | 패밀리 | 굵기 | 크기/행간 | 자간 |
|---|---|---|---|---|
| `Heading/H1` | Asta Sans | Bold 700 | 28 / 1.0 | 0 |
| `Body/Medium` | Asta Sans | Regular 400 | 14 / 1.5 | −0.28px (−2%) |
| `Body/Small` | Asta Sans | Regular 400 | 13 / 1.4 | 0 |
| `Label/Small` | Asta Sans | Medium 500 | 12 / 1.5 | 0 |

**스타일 미등록(하드코딩) 텍스트**: Stat 수치 22 Bold, 차트 카드 제목 15 SemiBold, 첨부 메타 11, 차트 축/범례 10(Regular/SemiBold), 채팅 헤더 제목(약 16 SemiBold 추정), 검색 페이지 H1(28 Bold이나 행간 다름).

### 1-5. 간격 · 반경 토큰

| 토큰 | 값 |
|---|---|
| `spacing-scale-05 / 10 / 15 / 20 / 25` | 5 / 10 / 15 / 20 / 25 px |
| `radius-container-medium` | 12 |
| `radius-control-large` | 14 (검색 바) |
| `radius-control-full` | 9999 |

- 토큰 외 하드코딩 값: 카드 패딩 16, Stat 패딩 16×14, 섹션 상단 여백 16/18/26/34, gap 4·6·8·12·16, 말풍선 반경 16/4, 첨부 반경 10, 차트 프리뷰 반경 8.
- 5px 배수 스케일과 실제 사용값(12·16 등)이 혼재.

### 1-6. 컴포넌트 목록

| 컴포넌트 (Figma) | Variant | 비고 |
|---|---|---|
| `Button` | Type: Main / Alternative / Outlined / Ghost × Size: Medium 32 / Small 28 × State: Default / Disabled × Icon only | 설명엔 "3종"이라 적혀 있으나 실제 4종(Ghost 포함). 흰색 라벨은 토큰 미연결 |
| `Card/Prompt` | Default / Disabled | 180×112, 텍스트 2줄 + 하단 아이콘 |
| `Status/Engine` | Connected / Disconnected | 초록/회색 점 + 라벨 |
| `Field/Composer` | Default / Disabled | 756×158, 플레이스홀더, 도메인 스코프 칩, 파일·이미지 첨부, 글자수 0/1000, 전송 버튼 |
| `Field/Select` | Medium/Small × Default/Open/Disabled × Placeholder/Selected | 도메인·유형 선택 |
| `Menu/List` | Medium(176×108) / Small | 드롭다운 메뉴, 선택 항목 배경 강조 |
| `Toggle` | Light/Dark × Default/Disabled | 테마 전환, sun/moon 아이콘 |
| `Logo` | – | 34×34 벡터 |
| `Sidebar` | – | 네비 3개 |
| `Chart/Bar`, `Chart/Line`, `Chart/Donut`, `Chart/StackedBar` | – | 314×150, 절대좌표 도형으로 그려진 정적 차트 |
| `Card/ChartSuggestion` | `recommended`, `chart` 속성 | 제목·설명·프리뷰, 선택 시 브랜드 테두리 |
| (비컴포넌트) | 키워드 칩, 최근 그래프 카드, Stat 카드, 사용자 말풍선, 첨부 카드, AI 발신자, Empty/Error State | 인스턴스·프레임으로만 존재 → 코드에서 컴포넌트화 필요 |

---

## 2. 이미지 · 아이콘 · 인터랙션 · 반응형

### 2-1. 이미지
- **래스터 이미지 없음.** 로고는 벡터(SVG) 그룹.
- 차트는 이미지가 아닌 Figma 도형 → 코드에서 차트 라이브러리 또는 SVG 컴포넌트로 재구현 필요.
- 숨김 아바타(32px 원) 존재 → 사용자 프로필 이미지 영역 예정으로 보이나 사양 없음.
- MCP 에셋 URL은 **7일 후 만료** → 구현 시 로컬 다운로드 필수.

### 2-2. 아이콘
- 14×14, stroke 1 로 정규화 (컴포넌트 설명: "시안 4:xxx 에서 추출").
- 목록: `arrow-right`, `chevron-down`, `refresh-cw`, `circle-plus`, `image`, `layers`, `search`, `book-open`, `message-square`, `activity`, `file-text`, `trending-up`, `shield-check`, `sun`(16), `moon`(16).
- 이름이 **Lucide 아이콘 세트와 일치** → Figma SVG 내보내기 vs `lucide` 패키지 사용 중 결정 필요(stroke 1 / 14px 재현 확인).

### 2-3. 인터랙션 (화면에서 확인된 상태)
| 요소 | 확인된 상태 | 누락 |
|---|---|---|
| 사이드바 네비 | 활성(원형 배경, 검색 페이지) | hover, 툴팁, 라우팅 |
| 프롬프트 카드 | Default / Disabled | hover, 클릭 시 동작(입력창 채움? 즉시 전송?) |
| 추천 질문 새로고침 | 버튼 | 새로고침 애니메이션·데이터 소스 |
| 컴포저 | Default / Disabled, 0/1000 카운터 | 포커스, 입력 중, 전송 중, 1000자 초과, 첨부 후 상태 |
| 도메인/유형 Select | Default / Open / Disabled | 키보드 탐색, 외부 클릭 닫기 |
| 차트 제안 카드 | 선택(브랜드 테두리) + 추천 태그 | hover, 다중 선택 여부 |
| Quick Actions | Main + Outlined 버튼 3개 | 실제 동작(보고서 생성, PDF 내보내기) |
| 검색 | 기본/드롭다운/결과/결과없음/로딩/오류 7종 | 결과 카드 클릭, 정렬(최신순) 메뉴, 결과 더 보기 페이징 |
| 엔진 상태 | 연결됨 / 연결 끊김 | 재연결 로직 |
| 테마 토글 | Light/Dark 컴포넌트 | **Dark 화면·토큰 값 없음** |
- 프로토타입 연결/트랜지션/모션 정보: MCP로 조회 불가 또는 미정의.

### 2-4. 반응형
- **1440px 데스크톱 프레임만 존재.** 태블릿/모바일 브레이크포인트, 사이드바 축소 방식, 4열 카드 줄바꿈 규칙 모두 미정의.
- Auto Layout(flex 1) 구조라 카드 폭은 유동 대응 가능하나 본문 756px 고정이 기준.

---

## 3. 기술스택 · 폴더구조 · MD 규칙 · 재사용 코드

| 항목 | 확인 결과 |
|---|---|
| 작업 폴더 | 로컬 프로젝트 폴더 — 조사 시점 **완전히 비어 있음** (이번에 `docs/`만 생성) |
| Git | 저장소 아님 |
| `package.json` / 빌드 설정 | 없음 → 기술스택 미정 |
| 기존 MD 규칙 (`CLAUDE.md`, `README.md`, `AGENTS.md`, 코딩 컨벤션) | 없음 (로컬·Figma 모두) |
| Figma 내 MD/문서 규칙 | 별도 문서 프레임 없음. 컴포넌트 설명(description)에 일부 규칙만 존재 |
| 재사용 가능한 코드 | 없음. Figma MCP가 생성한 React + Tailwind **참고용 코드**만 있음(절대좌표 포함, 그대로 사용 불가) |
| Code Connect 매핑 | 없음 |

---

## 4. 확인된 사실 / 누락 정보 / 위험 요소

### 4-1. 확인된 사실

| # | 항목 | 내용 |
|---|---|---|
| F1 | 화면 | AI 홈, AI 채팅(크레딧 보고서), 검색 7상태 = 총 9개 화면, 모두 light / 1440 |
| F2 | 레이아웃 | 사이드바 76 고정 + 본문 756 중앙 정렬 + 우상단 시스템 컨트롤 |
| F3 | 컬러 | Semantic 변수 약 20개 (surface/foreground/border/icon + 그라데이션 2종) |
| F4 | 폰트 | Asta Sans 단일 패밀리, 텍스트 스타일 4종 |
| F5 | 간격/반경 | spacing 5단계(5~25), radius 3종(12/14/9999) |
| F6 | 컴포넌트 | Button(4타입×2크기×2상태×아이콘), Select, Menu, Toggle, Composer, Card 2종, Chart 4종 등 |
| F7 | 아이콘 | 14px stroke-1 Lucide 계열 13종 + sun/moon |
| F8 | 이미지 | 래스터 없음, 로고 SVG 1종 |
| F9 | 상태 | 검색은 로딩/빈 결과/오류까지 정의됨 |
| F10 | 로컬 | 코드·MD 규칙·스택 정보 없음 |

### 4-2. 누락 정보 (결정 필요)

| # | 항목 | 영향 | 제안 기본값 |
|---|---|---|---|
| M1 | 기술스택 (프레임워크, 스타일링) | 전체 구현 | React + Vite + TypeScript + CSS 변수(토큰) |
| M2 | 반응형 브레이크포인트·모바일 레이아웃 | 레이아웃 전체 | 데스크톱 우선, ≤1024 카드 2열, ≤768 사이드바 하단/숨김 |
| M3 | Dark 테마 토큰 값·화면 | 테마 토글 | 1차 범위에서 토글 UI만, 다크 값은 디자인 확정 후 |
| M4 | hover / focus / pressed 상태 | 접근성·UX | 공통 규칙으로 임의 정의 후 디자인 확인 |
| M5 | 백엔드/API (AI 응답, 검색, 파일 업로드, 엔진 상태) | 데이터 연동 | 1차는 목업 데이터 |
| M6 | 채팅 목록·가이드 페이지 화면 | 라우팅 | 사이드바 링크만, 페이지 미구현 |
| M7 | 차트 구현 방식 | 의존성 | 정적 SVG 컴포넌트 또는 차트 라이브러리 택1 |
| M8 | 아이콘 소스 | 에셋 관리 | lucide 패키지 vs Figma SVG 다운로드 |
| M9 | 하드코딩 값의 토큰화(16/12/8, 22·15·11·10px 폰트) | 디자인 일관성 | 코드에서 추가 토큰으로 정의 |
| M10 | 사용자 이름·날짜 등 동적 데이터 출처 | 개인화 | props/목업 |
| M11 | 프로토타입 플로우·애니메이션 | 인터랙션 | 기본 트랜지션(150~200ms) |
| M12 | 첨부 파일 형식·용량 제한, 1000자 초과 처리 | 입력 검증 | 미정 |

### 4-3. 위험 요소

| # | 위험 | 수준 | 대응 |
|---|---|---|---|
| R1 | **Asta Sans 웹폰트 확보/라이선스** 미확인 — 미로딩 시 한글 폴백으로 레이아웃 차이 | 높음 | 웹폰트 제공처·라이선스 확인, 폴백 스택(Pretendard 등) 지정 |
| R2 | 반응형 사양 부재 → 임의 결정 시 재작업 | 높음 | 브레이크포인트 사전 합의 |
| R3 | Dark 토큰 없음인데 토글 존재 | 중간 | 범위 명시(1차 light only) |
| R4 | 대비 부족: `#A2A4A7` on `#F4F6F9` ≈ 2.3:1 (WCAG AA 4.5:1 미달) — 서브텍스트·플레이스홀더 | 중간 | 디자이너 확인 또는 접근성 보정 |
| R5 | 컴포넌트 설명과 실제 불일치 (Button "3종/높이 32 고정" vs 실제 4종·28/32, 흰색 토큰 미연결) | 낮음 | 실제 variant 기준 구현 |
| R6 | 하드코딩 값 다수 → 토큰 체계 불완전 | 중간 | 코드 토큰 확장 후 문서화 |
| R7 | Figma 에셋 URL 7일 만료 | 낮음 | 구현 착수 시 즉시 로컬 저장 |
| R8 | 차트가 절대좌표 도형 → 실제 데이터 바인딩 시 시각 차이 | 중간 | 데이터 기반 SVG로 재구현, 시안과 비교 검증 |
| R9 | 기존 코드·규칙 없음 → 컨벤션을 새로 정해야 함 | 낮음 | 승인 시 `CLAUDE.md`(규칙) 함께 생성 제안 |
| R10 | 그라데이션 텍스트(`background-clip:text`) 브라우저/고대비 모드 호환 | 낮음 | 폴백 단색 지정 |

---

## 5. 다음 단계 (승인 필요)

### 결정 기록
- 2026-12-01: **기술스택 = React + Vite + TypeScript** (M1 확정, 사용자 승인)
- 2026-12-01: **1차 범위 = 홈 + 채팅 + 검색(7상태) 전체**, 목업 데이터 사용
- 2026-12-01: **반응형 = 기본 규칙 추가** (≤860 카드 2열·차트 1열, ≤768 사이드바 → 상단 바, ≤640 검색 바 줄바꿈, ≤560 요약 1열)
- 2026-12-01: **다크 모드 = 라이트만**, 토글은 UI 상태만 전환
- 2026-12-01: **아이콘 = lucide-react** (size 14, strokeWidth 1), 로고만 Figma SVG
- 2026-12-01: **사이드바 활성 표시 = 채팅 화면에서도 유지** (Figma 채팅 프레임과 다름, 검증 D1)
- 검증 결과: [02-verification.md](02-verification.md)

### 구현 결과 (2026-12-01)
- 홈 / 채팅 / 검색(7상태) 구현 완료 → 실행 방법·폴더 구조는 [README.md](../../README.md)
- R1 해소: **Asta Sans는 Google Fonts에서 제공**(400/500/600/700, 한글 서브셋 포함) — 브라우저에서 로드 확인
- 1440×1024 기준 주요 요소 위치가 Figma와 ±7px 이내 (홈 블록은 세로 중앙 정렬로 +6px)
- 375px에서 세 화면 모두 가로 스크롤 없음 확인
- 미해결: R4(보조 텍스트 대비), 다크 토큰, hover/focus 상태는 임의 정의 — 디자인 확인 필요

### 착수 전 결정 항목 (모두 결정됨)
1. ~~기술스택 확정 (M1)~~ → 확정
2. 반응형 범위 (M2) · 다크 모드 범위 (M3)
3. 아이콘·차트 구현 방식 (M7, M8)
4. 구현 범위: 홈 / 채팅 / 검색(7상태) 중 우선순위
