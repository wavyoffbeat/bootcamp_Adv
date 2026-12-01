# 작업 보고서 — 분석 어시스턴트 UI

- 작성일: 2026-12-01
- 결과물: Figma 시안(홈·채팅·검색 7상태)을 React + Vite + TypeScript 웹으로 구현하고 검증

## 단계별 진행

| 단계 | 요청 (프롬프트) | 결과 |
|---|---|---|
| 1. 조사 | [prompts/01-research.md](../prompts/01-research.md) | Figma 화면 9개·토큰·컴포넌트·아이콘·폰트 분석, 누락 정보·위험 요소 정리 → [01-figma-research.md](01-figma-research.md) |
| 2. 구현 | [prompts/02-implementation.md](../prompts/02-implementation.md) | 스택·범위·반응형·다크 모드·아이콘 결정 후 구현. Node.js LTS 설치, Asta Sans 웹폰트 확인 |
| 3. 검증 | [prompts/03-verification.md](../prompts/03-verification.md) | Figma ↔ 브라우저 비교, PC·모바일 테스트, 결함 12건 중 11건 수정·재검증 → [02-verification.md](02-verification.md) |
| 4. 업로드 | [prompts/04-github-upload.md](../prompts/04-github-upload.md) | 지정 저장소 확인·정리·검사 후 승인 받아 반영 |

## 구현 내용

- **화면**: 홈(`#/`), 채팅 보고서(`#/chat`), 검색(`#/search`) — 검색은 기본·드롭다운·결과·결과 없음·로딩·오류
- **컴포넌트**: Button(4타입×2크기), Dropdown(Select+Menu, 키보드 지원), Composer(첨부·글자 수), PromptCard, ChartSuggestionCard, StateMessage, Sidebar, SystemControls(엔진 상태·테마 토글)
- **차트**: 막대·꺾은선·도넛·누적 막대를 데이터 기반 SVG로 직접 구현 (외부 차트 라이브러리 없음)
- **토큰**: Figma 변수를 같은 이름의 CSS 변수로 옮김 (`src/styles/tokens.css`)
- **반응형**: ≤860 카드 2열, ≤768 사이드바 → 상단 바, ≤640 검색 바 줄바꿈, ≤560 요약 1열

## 검증 요약 ([상세](02-verification.md))

| 판정 | 개수 |
|---|---|
| 1차 결함 → 수정 후 Pass | 11 |
| Fail (최종) | 0 |
| Warning (최종) | 6 — 결과 건수 목업 차이(V5), 스크롤바 7px(L10), 모바일 차트 축 글자 9px(T4·M9), 보조 텍스트 대비 2.3:1(C7), 오류 후 엔진 상태 유지(P25) |
| Not tested | 9 — 실제 IME 조합, OS 파일 선택창, 실제 모바일 기기, Safari·Firefox, 스크린리더, 태블릿 폭 등 |

검증 스크린샷(수정 후): [../screenshots/](../screenshots/) — PC 8장(`pc-*`), 모바일 375px 5장(`mo-*`).
Figma 원본 비교용: [../../design/figma/](../../design/figma/)

## 결정 기록

| 결정 | 내용 |
|---|---|
| 기술스택 | React 18 + Vite 5 + TypeScript 5.6, CSS Modules |
| 범위 | 홈·채팅·검색 전체, 목업 데이터 |
| 다크 모드 | 라이트만 (Figma에 다크 토큰 없음) |
| 아이콘 | lucide-react |
| 사이드바 활성 표시 | 채팅 화면에서도 유지 (Figma와 다름, 승인) |

## 남은 과제

- D2: Windows 클래식 스크롤바로 긴 페이지 본문이 7px 이동 — 처리 방식 결정 대기
- 보조 텍스트 대비, hover·focus 상태, 다크 토큰 — 디자이너 확인 필요
- 백엔드(AI 응답·검색·업로드) 연동, 가이드·채팅 목록 화면 디자인
