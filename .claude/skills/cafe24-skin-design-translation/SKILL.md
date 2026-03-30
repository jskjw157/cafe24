---
name: cafe24-skin-design-translation
description: |
  Cafe24 전용 스킨에서 React/Next.js/Tailwind/Radix/Framer Motion 등 현대 프론트엔드 디자인을 HTML/CSS/JS(jQuery)와 Cafe24 템플릿 문법으로 번역한다.
  사용 시기: (1) 카페24 스킨 디자인 포팅/재구성 (2) Tailwind/Framer Motion/Radix 기반 UI를 Cafe24로 이식 (3) 디자인 토큰/CSS 변수/접근성 구조 설계 (4) Cafe24 템플릿 치환코드를 유지하며 UI 감도를 맞출 때 (5) 사용자가 "디자인을 Cafe24로 번역", "현대 디자인을 스킨에 적용", "디자인 토큰 생성" 요청 시 (project)
---

# Cafe24 Skin Design Translation

Cafe24 스킨 제약 안에서 디자인 철학을 보존하고, 실제 적용 가능한 HTML/CSS/JS로 재구성한다.

## 전제 및 레퍼런스

- 반드시 전제 정리를 먼저 확인한다: `references/cafe24-skin-design-realities.md`.
- 디자인 라이브러리 원칙은 다음 문서를 참고한다:
  - `doc/design_libs/tailwind/reference.md` (토큰/스케일/유틸리티 사고방식)
  - `doc/design_libs/radix-colors/reference.md` (색상 스케일 구성)
  - `doc/design_libs/framer-motion/reference.md` (모션 원칙, CSS가 더 적합한 경우)
  - `doc/design_libs/iconify/reference.md` (아이콘 수급 시 참고)
- 최소 스켈레톤이 필요하면 번들 에셋을 사용한다: `assets/skin-skeleton`

## 기본 워크플로우

1. 적용 대상 스킨 범위를 합의한다: `skin1`~`skin5`, `base`, `baseFront`, `mobile*` 중 어디에 반영할지 먼저 정한다.
2. 레이아웃 진입점을 찾고 Cafe24 지시어를 보존한다: `<!--@css-->`, `<!--@js-->`, `<!--@import-->`, `<!--@contents-->`는 유지한다.
3. 디자인 토큰을 먼저 정의한다: `css/tokens.css`에 색상/여백/타이포/라운드/쉐도우/이징을 정리한다.
4. 컴포넌트 구조를 번역한다: 시맨틱 HTML + aria 속성 + Cafe24 치환코드/모듈 속성 유지.
5. 인터랙션은 CSS 중심으로 구현한다: `opacity/transform` 기반의 짧은 transition, JS는 최소화한다.
6. 최종 점검한다: 금지 항목 위반 여부(버튼 스타일 과다, 카드/그림자 남발 등)와 모바일 대응.

## 설계 원칙 요약

- Tailwind는 "유틸리티"가 아니라 "토큰 사고방식"만 가져온다.
- Radix UI는 "컴포넌트"가 아니라 "접근성 구조"만 차용한다.
- Framer Motion은 "프레임워크"가 아니라 "모션 감도"만 번역한다.
- Cafe24 치환코드(`{$...}`)와 `module="..."` 속성은 삭제하지 않는다.

## 산출물 기준

- 토큰, 레이아웃, 상품/컴포넌트 스타일을 분리한 파일 구조를 제시한다.
- 변경 범위와 경로를 함께 기록한다.
- React/Next.js 전용 기능은 사용 불가임을 명확히 안내하고 대체안을 제시한다.

## 체크리스트

- 전제 정리 문서를 확인했는가?
- 토큰을 먼저 정의했는가?
- 접근성 구조(aria)를 수동 적용했는가?
- 모션은 CSS 중심으로 최소화했는가?
- Cafe24 지시어/치환코드를 보존했는가?
