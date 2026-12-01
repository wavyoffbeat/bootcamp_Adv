# 검증 요청 프롬프트 기록

- 기록일: 2026-12-01
- 단계: 검증(Verification) — 승인된 요구사항 vs 실제 웹 구현

## 원문

```
승인된 요구사항과 실제 웹 구현 결과를 비교 검증해줘.

1. 피그마 원본과 브라우저 스크린샷을 비교해서 검증해줘.
2. 위치, 크기, 간격, 폰트, 컬러, 이미지, 컴포넌트들을 확인해줘.
3. PC, 모바일에서 잘림, 링크, 입력, 상태를 테스트해줘.
4. Pass/Fall/Waringin/Note tested/ N/A 근거를 기록해줘.
5. 오류 수정 후 재검증하고 결정 변경은 승인을 받아.

프롬프트와 검증 결과를 로컬 MD에 저장해. 미검증항목은 Pass 처리하지마.
```

## 해석

- 판정 값: **Pass / Fail / Warning / Not tested / N/A** (원문의 "Fall"=Fail, "Waringin"=Warning으로 해석)
- 미검증 항목은 Pass가 아니라 Not tested로 기록
- 오류(구현이 승인된 요구사항·Figma와 다름)는 수정 후 재검증
- 승인된 결정(스택·범위·반응형·다크모드·아이콘)을 바꿔야 하는 경우는 수정하지 않고 승인 요청

## 산출물

- 검증 결과: [../reports/02-verification.md](../reports/02-verification.md)
- 검증 스크린샷: [../screenshots/](../screenshots/)
