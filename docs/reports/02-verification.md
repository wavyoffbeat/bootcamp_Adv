# 구현 검증 결과 (Figma vs 웹)

- 검증일: 2026-12-01
- 요청 원문: [../prompts/03-verification.md](../prompts/03-verification.md)
- 스크린샷: [../screenshots/](../screenshots/) (수정 후 재캡처), Figma 원본: [../../design/figma/](../../design/figma/)
- 기준: 승인된 요구사항([01-figma-research.md](01-figma-research.md) 결정 기록) + Figma `RhLtguEHZKRGEbKpZ8hR8V`
- 대상: `npm run dev` (http://localhost:5173), 최종 `npm run build` 통과

## 판정 기준

| 판정 | 의미 |
|---|---|
| **Pass** | 실제로 측정·실행해서 기준과 일치함을 확인 |
| **Fail** | 기준과 다름 (수정 대상) |
| **Warning** | 동작은 하지만 차이·위험이 남아 있음 |
| **Not tested** | 이번 검증에서 확인하지 못함 — Pass 아님 |
| **N/A** | 기준이 없거나 범위 밖 |

- 위치·크기 허용 오차: **±3px 이내 Pass**, 4–8px Warning, 8px 초과 Fail
- 컬러: Figma 변수 값과 computed color 가 정확히 같아야 Pass

## 검증 방법

| 방법 | 도구 | 쓰인 곳 |
|---|---|---|
| Figma 원본 | Figma MCP `get_screenshot`, `get_design_context`(노드별 좌표·토큰·상태 스펙) | 전체 |
| 원해상도 스크린샷 비교 | headless Edge 1440×1024 / 1440×1342 캡처 ↔ Figma 스크린샷 육안 비교 | 홈, 채팅, 검색-01 |
| DOM 실측 | 브라우저 `getBoundingClientRect` + `getComputedStyle` 값을 Figma 좌표·토큰과 대조 | 전 화면·전 상태 |
| 기능 테스트 | 브라우저 패널에서 클릭·키 입력(실제 키보드 이벤트 포함) 및 DOM 이벤트 스크립트 | PC 1440, 모바일 375 |

> 한계: 검색-02~07 상태는 원해상도 스크린샷이 아니라 **DOM 실측 + 저해상도 패널 스크린샷**으로 비교했습니다. headless Edge는 최소 창 폭(~500px) 때문에 375px 캡처가 무효여서 폐기했고, 모바일 시각 확인은 브라우저 패널의 375×812 에뮬레이션으로 했습니다.

---

## 1. 1차 검증에서 발견한 결함과 수정 (재검증 완료)

| # | 항목 | 1차 결과 | 근거 (Figma vs 웹) | 수정 | 재검증 |
|---|---|---|---|---|---|
| F1 | 홈 세로 위치 | Warning | 제목 y 245 vs **251** (+6px, 전 요소 동일) | 상하 padding 108/80으로 조정 | **Pass** — 245 / 301 / 385 / 515 / 577 / 790 전부 일치 |
| F2 | 검색 바 테두리 색 | Fail | Figma 기본 `border-neutral-primary #DAE3EF` vs 웹 `#C2CDDD` | 기본 primary, 포커스 시 strong | **Pass** — 기본 `rgb(218,227,239)`, focus `rgb(194,205,221)` |
| F3 | 도메인·유형 드롭다운 위치·폭 | Warning | x 813/943 vs **809/941**, 폭 +2px (투명 border) | border 제거, 열림·hover는 inset ring | **Pass** — 813/943, 폭 119.7/108 (Figma 120/109), 메뉴 813,277,176×108 |
| F4 | 비활성 버튼 색 | Fail | Figma Main·Alt Disabled bg `#F4F6F9`, Outlined Disabled border `#EAEAEA` vs 웹 bg `#F1F4F8` | 토큰 교체 | **Pass** — 로딩·오류 검색 버튼 bg `rgb(244,246,249)`, 글자 `#A2A4A7` |
| F5 | 로딩 상태 정렬 칩 | Fail | Figma bg `#F4F6F9` + border `#EAEAEA` + 글자 tertiary vs 웹 bg `#F1F4F8`, 테두리 없음 | Dropdown disabled 스타일 | **Pass** |
| F6 | 로딩 카드 | Fail | Figma 문구 "그래프를 / 불러오는 중", border `#EAEAEA` vs 웹 "그래프", `#DAE3EF` | 문구·Card Disabled 스타일 | **Pass** |
| F7 | 로딩 결과 헤더 색 | Fail | Figma tertiary `#A2A4A7` vs 웹 primary | data-loading 스타일 | **Pass** |
| F8 | 오류 상태 검색 버튼 | Fail | Figma Search-07 = Disabled vs 웹 활성 | `status==='error'` 시 disabled | **Pass** — disabled, "검색 홈으로" 후 다시 활성 |
| F9 | 컴포저 Disabled 스펙 | Fail (코드 검토) | Figma bg 흰색 + border `#EAEAEA` vs 웹 bg `#F1F4F8` | 스펙대로 수정 | **Not tested** — 현재 화면에서 비활성 컴포저를 쓰는 곳이 없어 렌더 확인 못 함 |
| F10 | 도넛·누적 막대 카드 높이 | Warning | 264 vs **270** (헤더 min-height 24) | min-height 제거 | **Pass** — 264 |
| F11 | 인기 키워드 4개가 결과 0건 | Warning | 작업일지 요약·불량률 추이·에너지 사용량·라인별 생산량 → 빈 결과 | 목업 검색을 토큰 AND 매칭으로, 키워드별 목업 그래프 4건 추가 | **Pass** — 7개 칩 모두 결과 1–2건 |
| F12 | 모바일 앵커 스크롤 | Warning | scrollIntoView 시 카드가 60px 상단 바에 가려짐 | ≤768px `scroll-padding-top: 72px` | **Pass** — 카드 top 72px |

---

## 2. 시각 비교 (Figma 원본 ↔ 브라우저 스크린샷)

| # | 화면 | 판정 | 근거 |
|---|---|---|---|
| V1 | 홈 `light/AImain` | **Pass** | 1440×1024 원해상도 캡처 비교: 레이아웃·그라데이션 제목·카드·컴포저·고지문 일치 |
| V2 | 채팅 `light/AIchat-CreditReport` | **Pass** (승인된 차이) | 1440×1342 캡처 비교: 첨부·말풍선·요약·차트 4종·빠른 실행·컴포저 일치. 사이드바 '채팅 목록' 활성 표시는 Figma에 없지만 D1에서 유지하기로 승인됨 |
| V3 | 검색-01 기본 | **Pass** | 1440×1024 캡처 비교: 제목·검색 바·칩 7개(앞 3개 아이콘)·최근 그래프 4장 순서까지 일치 |
| V4 | 검색-02/03 드롭다운 열림 | **Pass** | DOM: 메뉴 위치·크기 Figma와 동일, 선택 항목 tertiary 배경, 트리거 strong ring |
| V5 | 검색-04 결과 | **Warning** | 스타일·그리드(181.5×112, 간격 10) Pass. 데이터 차이: 웹 "9건"(더 보기 시연용) vs Figma "8건" |
| V6 | 검색-05 결과 없음 | **Pass** | 문구·아이콘 원·필터 초기화 버튼·추천 키워드 섹션 일치 |
| V7 | 검색-06 로딩 | **Pass** (수정 후) | F4–F7 |
| V8 | 검색-07 오류 | **Pass** (수정 후) | 문구·다시 시도(Main)·검색 홈으로(Ghost)·엔진 상태 "연결 끊김"(회색 점)·검색 버튼 Disabled |
| V9 | 차트 4종 | **Pass** | 막대(최고치 강조·5,470 라벨), 꺾은선(채움·마지막 점·+10.5%), 도넛(42/27/19/12%, 중앙 48,320), 누적 막대(4색 순서) — Figma 스크린샷과 형태·색·범례 일치 |

## 3. 위치·크기·간격 (1440×1024 실측)

| # | 요소 | Figma | 웹 | 판정 |
|---|---|---|---|---|
| L1 | 사이드바 / 로고 / 내비 | 0,0,76×1024 / 21,25 34px / y 74·117·160 | 동일 | **Pass** |
| L2 | 시스템 컨트롤 / 토글 | 1265,20 163×28 / x 1368 | 동일 | **Pass** |
| L3 | 홈 본문 블록 | 380, y 245…790 | 동일 (F1 후) | **Pass** |
| L4 | 홈 프롬프트 카드 | 180×112, x 0/192/384/576 | 동일 | **Pass** |
| L5 | 컴포저 / 도메인 칩 / 전송 | 756×158 / 우측 20 / 32px | 756×158 / 119.7×32 / 32px | **Pass** |
| L6 | 채팅 헤더·스레드·메시지 | y 24 / 96 / 사용자 첨부 x+558, 말풍선 x+385 | y 24 / 96 / x+559, x+385 (1px) | **Pass** |
| L7 | 채팅 요약 카드 | 3 × 244×78, 간격 12 | 동일 | **Pass** |
| L8 | 차트 제안 카드 | 행1 271, 행2 264, 간격 16 | 269 / 264 / 16 | **Pass** (−2px) |
| L9 | 빠른 실행·컴포저·고지문 | y 1042 / 1110 / 1284 | 1039 / 1107 / 1281 | **Pass** (−3px) |
| L10 | 채팅 가로 위치 (스크롤바) | x 380 | **x 373** (Windows 클래식 스크롤바 15px 때문에 −7px) | **Warning** — 스크롤바가 화면을 덮는 macOS·모바일에서는 0px. → **결정 필요 D2** |
| L11 | 검색 제목·검색 바 | y 140 / 229, 756×54 | 동일 | **Pass** |
| L12 | 검색 칩 / 최근 카드 | y 336, 칩 폭 100·112·100·70·81·93·93 / 181.5×112 | 폭 ±1px / 동일 | **Pass** |

## 4. 폰트

| # | 항목 | 판정 | 근거 |
|---|---|---|---|
| T1 | 패밀리 | **Pass** | computed `"Asta Sans"`, Google Fonts 400/500/600/700 한글 서브셋 실제 로드 |
| T2 | 스타일 4종 | **Pass** | H1 28/700/28px, Body/Medium 14/400/21px/−0.28px, Body/Small 13/400/18.2px, Label/Small 12/500/18px |
| T3 | 스타일 외 텍스트 | **Pass** | 채팅 제목 16/600, 카드 제목 15/600, 요약 수치 22/700, 첨부 13/500·11/400 — Figma 값과 같음 |
| T4 | 모바일 차트 축 글자 | **Warning** | SVG가 285px로 줄어 축 글자 ≈9.1px (Figma 10px). 가독성 확인 필요 |

## 5. 컬러

| # | 항목 | 판정 | 근거 (computed) |
|---|---|---|---|
| C1 | 배경·표면 | **Pass** | body `#F4F6F9`, 카드·사이드바 `#FFF`, 칩 `#F1F4F8` |
| C2 | 텍스트 3단계 | **Pass** | `#1C1C1C` / `#6A6E72` / `#A2A4A7`, 플레이스홀더 Figma대로(컴포저 secondary, 검색 tertiary) |
| C3 | 브랜드·성공 | **Pass** | 전송·주 버튼·+10.5% `#5B3FE8`, 연결 점 `#2E7D51` |
| C4 | 테두리 | **Pass** | 카드 `#DAE3EF`, 차트 카드·첨부 `#EAEAEA`, 선택 카드 브랜드 1.5px |
| C5 | 그라데이션 제목 | **Pass** | 시각 비교 — 이름 `#A13D99→#7042DB`, 둘째 줄 `#121212→#241C52→#5733EB` |
| C6 | 상태별 색 (비활성·로딩·오류) | **Pass** (수정 후) | F4–F8 |
| C7 | 보조 텍스트 대비 | **Warning** | `#A2A4A7` on `#F4F6F9` ≈ 2.3:1 — WCAG AA 미달 (Figma 그대로 구현, 디자이너 확인 필요) |

## 6. 이미지·아이콘

| # | 항목 | 판정 | 근거 |
|---|---|---|---|
| I1 | 로고 SVG | **Pass** | `/src/assets/logo-mark.svg` 로드, 34px 안 마크 13×17 (Figma 12.85×16.83) |
| I2 | 아이콘 | **Pass** | lucide(승인된 결정) 14×14, stroke 1.714/24 → 실제 1px, 화면별 아이콘 종류 Figma와 일치 |
| I3 | Figma 임시 에셋 URL 잔존 | **Pass** | 코드에 `figma.com/api/mcp/asset` 참조 없음 |
| I4 | 래스터 이미지 | **N/A** | 디자인에 없음 |

## 7. 컴포넌트

| # | 컴포넌트 | 판정 | 근거 |
|---|---|---|---|
| K1 | Button 4타입 × 2크기 | **Pass** | Main·Outlined·Ghost 사용처 실측, Disabled F4 수정 후 Pass |
| K2 | Field/Select + Menu/List | **Pass** | 트리거 32/28px, 반경 14, 메뉴 176px·패딩 5·항목 32px |
| K3 | Field/Composer | **Pass** (Default) / **Not tested** (Disabled, F9) | |
| K4 | Card/Prompt | **Pass** | Default·Disabled(로딩) |
| K5 | Card/ChartSuggestion | **Pass** | 추천 태그(12% 틴트), 선택 테두리 |
| K6 | Status/Engine + Toggle | **Pass** | Connected/Disconnected 문구·점 색, 토글 60×28 |
| K7 | Toggle Dark 색 전환 | **N/A** | 승인된 결정: 라이트만 (aria-checked·data-theme만 바뀜 확인) |

## 8. 기능 테스트 — PC (1440×1024)

| # | 항목 | 판정 | 근거 |
|---|---|---|---|
| P1 | 링크: 로고→홈, 채팅 목록, 검색 | **Pass** | hash `#/`, `#/chat`, `#/search` + aria-current |
| P2 | 링크: 가이드 | **Pass** | 이동 없음, aria-disabled, 제목 "가이드 (준비 중)" (화면 미정의) |
| P3 | 없는 경로 `#/bogus` | **Pass** | 홈으로 대체 |
| P4 | 프롬프트 카드 클릭 → 입력창 채움 | **Pass** | "설비 이상 징후 원인과 조치 이력 찾아줘", 22/1000 |
| P5 | 추천 질문 새로고침 | **Pass** | 다른 4개로 바뀌고, 한 번 더 누르면 처음으로 돌아옴 |
| P6 | 글자 수 / 최대 1000 | **Pass** | maxlength 1000, 1000/1000 표시 |
| P7 | Enter 전송 / Shift+Enter / 빈 입력 | **Pass** | Enter → `#/chat`, Shift+Enter·빈 입력은 이동 안 함 |
| P8 | 실제 키보드 한글 입력 → Enter | **Pass** | 채팅에서 "한글 입력 테스트" 1회만 추가, 입력창 비워짐 |
| P9 | IME 조합 중 Enter 방지 | **Not tested** | 자동화 입력은 조합(composition) 이벤트를 만들지 않음 — 실제 한글 IME로 수동 확인 필요 |
| P10 | 파일·이미지 첨부 | **Pass** (부분) | 버튼이 파일 선택창 호출, 파일 2개 첨부 표시·삭제, 첨부만으로 전송. 이미지 accept `image/*` |
| P11 | OS 파일 선택창에서 실제 선택 | **Not tested** | 자동화 불가 (DataTransfer로 대체 검증) |
| P12 | 도메인 드롭다운 키보드 | **Pass** | ↓ 열림, ↓+Enter 선택, Esc 닫힘, 바깥 클릭 닫힘 |
| P13 | 차트 카드 선택 | **Pass** | 클릭·Enter·Space, 빠른 실행 문구 "{차트}로 보고서 만들기" 갱신 |
| P14 | 빠른 실행 / 채팅 전송 | **Pass** | 말풍선 추가, 입력창 비워짐 |
| P15 | AI 응답 생성 | **N/A** | 범위 밖 (목업, 백엔드 없음) |
| P16 | 테마 토글 | **Pass** | aria-checked false→true, `html[data-theme=dark]` |
| P17 | 검색: 빈 검색 | **Pass** | 기본 상태 유지 |
| P18 | 검색: 로딩 → 결과 → 더 보기 | **Pass** | "검색 중" 비활성, aria-busy, 카드 8 → 결과 9건 → 더 보기 후 9장·버튼 사라짐 |
| P19 | 검색: 정렬 | **Pass** | 오래된순 첫 항목 10월 30일, 이름순 가나다 |
| P20 | 검색: 도메인·유형 필터 | **Pass** | 설비+막대 → 1건 |
| P21 | 검색: 결과 없음 → 필터 초기화 | **Pass** | 드롭다운이 전체로 돌아가고 다시 검색 |
| P22 | 검색: 키워드 칩 | **Pass** | 7개 모두 결과 (F11 후) |
| P23 | 검색: 오류 → 다시 시도 / 검색 홈으로 | **Pass** | 엔진 "연결 끊김", 다시 시도 시 재검색, 홈으로 시 입력 초기화·포커스·연결됨 |
| P24 | 전체 보기 / 접기 | **Pass** | 4 ↔ 8장, aria-expanded |
| P25 | 엔진 상태 유지 범위 | **Warning** | 오류 뒤 다른 페이지로 가도 "연결 끊김" 유지 (성공한 검색이나 "검색 홈으로" 때만 복구). 목업 동작 |
| P26 | hover·focus 시각 상태 | **N/A** | Figma에 정의 없음 (임의 정의, 동작만 확인) |

## 9. 기능 테스트 — 모바일 (375×812 에뮬레이션)

| # | 항목 | 판정 | 근거 |
|---|---|---|---|
| M1 | 가로 잘림·넘침 | **Pass** | 홈·채팅·검색 + 검색 로딩·결과·없음·오류 모두 scrollWidth 375, 화면 밖 요소 0 |
| M2 | 글자 잘림 | **Pass** | 말줄임 발생 요소 없음 (감지된 것은 의도된 sr-only 라벨뿐) |
| M3 | 상단 바·컨트롤 겹침 | **Pass** | 사이드바 → 375×60 고정 상단 바, 시스템 컨트롤과 본문·내비 겹침 0 |
| M4 | 터치 타깃 | **Pass** | 24px 미만 버튼·링크 0 (내비 28px, 버튼 28/32px) |
| M5 | 링크 | **Pass** | 검색·홈·채팅 이동 |
| M6 | 입력 | **Pass** | 채팅 전송 동작 |
| M7 | 상태 | **Pass** | 검색 4개 상태 렌더, 오류 시 엔진 점 회색(라벨은 ≤480px에서 스크린리더 전용) |
| M8 | 드롭다운 메뉴 화면 안 | **Not tested** | 수정 후 모바일 재측정 안 함 (1차에서 스크립트 오류로 결과 없음) |
| M9 | 차트 축 글자 크기 | **Warning** | T4 |
| M10 | 실제 기기 (iOS/Android 터치·키보드) | **Not tested** | 데스크톱 Chromium 에뮬레이션만 함 |

## 10. 미검증·범위 밖

| 항목 | 판정 | 이유 |
|---|---|---|
| Safari·Firefox | **Not tested** | Chromium(Edge·앱 브라우저)만 확인 |
| 스크린리더 실제 낭독 | **Not tested** | ARIA 속성만 확인 |
| 768–1024px 태블릿 폭 | **Not tested** | 1440, 375만 측정 |
| 다크 모드 색 | **N/A** | 승인된 결정 (라이트만) |
| 가이드·채팅 목록 화면 | **N/A** | Figma에 화면 없음 |

---

## 11. 승인이 필요한 결정 (수정하지 않음)

| # | 내용 | 선택지 |
|---|---|---|
| D1 | 채팅 화면에서 사이드바 '채팅 목록' 아이콘 활성 표시 — Figma 채팅 프레임에는 활성 표시가 없음 | **결정됨 (2026-12-01): 유지** — 검색 화면과 같은 규칙. Figma 채팅 프레임에 반영 요청 필요 |
| D2 | Windows 클래식 스크롤바 때문에 긴 페이지(채팅)에서 본문이 왼쪽으로 7px 이동 | ① 현행 유지 ② `scrollbar-gutter` 적용으로 모든 페이지 위치 통일 (짧은 페이지도 7px 이동) |

## 12. 요약

| 판정 | 개수 |
|---|---|
| Fail·Warning (1차) → 수정 후 Pass | 11 (F1–F8, F10–F12) |
| 수정했지만 Not tested | 1 (F9 컴포저 Disabled) |
| Fail (최종) | **0** |
| Warning (최종) | 6 (V5, L10, T4, C7, P25, M9) — V2는 D1 승인으로 Pass |
| 결정 대기 | D2 (스크롤바 7px) |
| Not tested | 9 (F9/K3, P9, P11, M8, M10, Safari·Firefox, 스크린리더, 태블릿 폭) |
