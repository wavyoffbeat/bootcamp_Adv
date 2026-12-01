# 디자인 리소스

원본 Figma 파일: `RhLtguEHZKRGEbKpZ8hR8V` (이 폴더의 PNG는 2026-12-01에 Figma MCP `get_screenshot`으로 내보낸 1440px 렌더입니다)

## Figma 프레임 스크린샷 (`figma/`)

| 파일 | Figma 프레임 | 노드 ID |
|---|---|---|
| `01-ai-main.png` | `light/AImain` | 2004:78 |
| `02-ai-chat-credit-report.png` | `light/AIchat-CreditReport` | 2012:325 |
| `03-search-01-default.png` | `light/Search-01-Default` | 2007:401 |
| `04-search-02-category-open.png` | `light/Search-02-Category-Open` | 2007:590 |
| `05-search-04-results.png` | `light/Search-04-Results` | 2007:978 |
| `06-search-05-no-results.png` | `light/Search-05-No-Results` | 2008:726 |
| `07-search-06-loading.png` | `light/Search-06-Loading` | 2008:894 |
| `08-search-07-error.png` | `light/Search-07-Error` | 2008:1049 |

`Search-03-Filter-Open`(2007:784)은 Search-02와 구성이 같아 생략했습니다.

## 코드로 옮긴 리소스

| 리소스 | 위치 |
|---|---|
| 디자인 토큰 (Figma Variables: 색·간격·반경·타이포·그림자) | [`src/styles/tokens.css`](../src/styles/tokens.css) |
| 로고 SVG | [`src/assets/logo-mark.svg`](../src/assets/logo-mark.svg), [`public/favicon.svg`](../public/favicon.svg) |
| 아이콘 | `lucide-react` (Figma 아이콘과 같은 이름, 14px·선 1px) |
| 폰트 | Asta Sans (Google Fonts, `index.html`에서 로드) |
| 토큰·컴포넌트 분석 | [`docs/reports/01-figma-research.md`](../docs/reports/01-figma-research.md) |
