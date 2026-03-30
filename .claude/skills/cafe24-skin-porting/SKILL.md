---
name: cafe24-skin-porting
description: |
  카페24 스킨/템플릿에 프론트엔드 디자인을 이식하는 포팅 스킬. React/Next/Figma 산출물을 HTML/CSS/Vanilla JS로 재구성하고 치환코드/모듈/지시어를 보존한다.
  사용 시기: (1) 현대 프론트엔드 디자인을 Cafe24로 포팅 (2) React/Next/Figma를 Cafe24 템플릿으로 변환 (3) Tailwind/Framer Motion/Radix를 HTML/CSS로 번역 (4) 사용자가 "Cafe24로 포팅", "React를 스킨으로 변환", "Figma 디자인 적용" 요청 시 (project)
---

# Cafe24 Skin Porting

## 개요

카페24 템플릿 제약을 전제로 디자인을 HTML/CSS/Vanilla JS로 재구성하고, 치환코드/모듈에 매핑해 스킨에 이식한다.

## 워크플로우

### 1) 범위 확정
- 대상 스킨과 디바이스 범위(PC, mobile*)를 확정한다.
- 레이아웃 진입점 `layout/basic/layout.html`과 `<!--@contents-->` 슬롯을 확인한다.
- 대상 페이지(메인/상품/주문/회원/마이쇼핑)를 지정한다.

### 2) 디자인 의도 추출
- 프레임워크는 레이아웃/타이포/인터랙션 의도만 참고한다.
- 컴포넌트 구조, 데이터 패칭, 상태 관리 로직은 버린다.

### 3) HTML/CSS/Vanilla JS 재작성
- 컴포넌트를 HTML 블록으로 변환한다.
- 스타일은 스킨 CSS(`layout/basic/css/*` 또는 `css/common.css`)로 이동한다.
- 인터랙션은 최소한의 DOM 스크립트로 구현한다.

### 4) 치환코드/모듈 매핑
- 동적 데이터는 `{$...}` 치환코드로 교체한다.
- 치환코드는 올바른 `module="..."` 블록 안에 둔다.
- 지시어 `<!--@layout-->`, `<!--@css-->`, `<!--@js-->`, `<!--@import-->`, `<!--@contents-->`는 삭제하지 않는다.

### 5) 템플릿/파일 매핑
- 커스텀 CSS는 모듈 CSS 뒤에 로드되도록 배치한다.

| 목적 | 파일 경로 | 비고 |
| --- | --- | --- |
| 전체 레이아웃 | `layout/basic/layout.html` | 헤더/푸터/본문 슬롯 |
| 헤더 | `layout/basic/header.html` | 상단 메뉴/로고 |
| 푸터 | `layout/basic/footer.html` | 하단 정보 |
| 메인 | `index.html` | 메인 진열/배너 |
| 상품 목록 | `product/list.html` | `product_listnormal` |
| 상품 상세 | `product/detail.html` | `product_detail` |
| 장바구니 | `order/basket.html` | `Order_BasketPackage` |
| 주문서 | `order/orderform.html` | 주문/결제 흐름 |
| 로그인 | `member/login.html` | `member_login` |
| 회원가입 | `member/join.html` | `member_join` |
| 마이페이지 | `myshop/index.html` | 마이쇼핑 |
| 공통 CSS | `layout/basic/css/common.css` | 변수/리셋 |
| 커스텀 CSS | `layout/basic/css/*.css` | 모듈 CSS 뒤 로드 |
| 공통 JS | `js/ui.js` | 보조 인터랙션 |

### 6) 검증
- 치환코드가 모듈 범위 안에 있는지 확인한다.
- PC/모바일 프리뷰를 확인한다.
- `#header/#footer` 기본 스타일에 눌리지 않는지 확인한다.

## 체크리스트

- 대상 스킨과 디바이스 범위를 확정했는가?
- 레이아웃 진입점과 `<!--@contents-->`를 보존했는가?
- 치환코드가 올바른 모듈 범위 안에 있는가?
- 커스텀 CSS가 모듈 CSS 뒤에 로드되는가?
- JS는 보조 역할로만 사용되는가?
- SPA/hydration 시도를 암묵적으로 포함하지 않았는가?
- PC/모바일 프리뷰에서 동일하게 보이는가?
- 동일 변경을 mobile* 스킨에도 반영했는가?
- 로그인/주문/결제 흐름을 유지했는가?
- 기본 `#header/#footer` 규칙과 충돌하지 않는가?

## 금지사항

- React/Next 빌드 산출물 붙여넣기
- hydration/SPA 유지 시도
- 클라이언트에서 상품 데이터 재조회
- `<!--@contents-->` 및 레이아웃 지시어 삭제

## 출력물

- 변경 파일 목록
- 치환코드/모듈 매핑 요약
- CSS/JS 로딩 순서 메모

## 참고

- `references/cafe24-porting-principles.md`
