# Cafe24 JS 안전성 가이드

JS 변경으로 페이지가 깨지거나, 패턴이 안전한지 판단할 때 사용한다.

## 출처 상태

이 가이드는 실무 기반이며 doc/cafe24_api에 명시적으로 문서화되어 있지 않다. 운영 가드레일로 사용한다.

## Cafe24에서 JS의 역할

JS는 UI 전용이다. 데이터 소스, 상태 관리자 또는 페이지 컨트롤러 역할을 해서는 안 된다.

## 허용 패턴 (안전함)

### DOM 전용 인터랙션
- 탭, 아코디언, 모달, 토글, 드롭다운
- 페이지 흐름이나 치환코드에 영향 없음

```js
document.querySelector(".tab").addEventListener("click", () => {
  document.body.classList.toggle("is-open");
});
```

### 클래스 토글 패턴
- JS는 클래스로만 상태를 설정
- CSS가 상태를 렌더링

```js
element.classList.add("active");
element.classList.remove("active");
```

### 간단한 UI 라이브러리 (DOM 기반)
- Swiper, Flickity, vanilla datepicker, lightbox
- React/Vue 의존성 없음

```html
<script src="/js/swiper.min.js"></script>
```

```js
new Swiper(".slider", { loop: true });
```

### 페이지 스코프 초기화
- 특정 페이지에서만 JS 실행

```js
if (document.body.classList.contains("product-detail")) {
  initProductPage();
}
```

### Cafe24 전역 변수
- Cafe24에서 제공하는 전역 변수 읽기는 괜찮음

```js
if (window.EC_FRONT_JS_CONFIG_SHOP?.language === "ko_KR") {
  // locale logic
}
```

## 경계 패턴 (제약 조건과 함께 허용)

### 수량 버튼
- 기존 수량 input 값만 업데이트
- 계산 로직 변경 금지

### 옵션 UI 커스터마이징
- 스타일링 및 선택 UI만
- 가격 재계산이나 옵션 데이터 재구성 금지

### 폼 UX 개선
- Placeholder, focus 제어, 인라인 메시지
- 필드명 변경이나 submit 가로채기 금지

### 스크롤 기반 UI
- 스크롤 시 클래스 추가/제거
- 콘텐츠 생성이나 fetch 금지

## 금지 패턴 (흐름 깨짐)

### 상품 데이터 재조회
```js
fetch("/api/product/123"); // 금지
```
가격, 옵션, 회원 등급, SEO 깨짐

### 상태 관리
```js
let state = { qty: 1 }; // 금지
```
페이지 간 상태가 리셋되고 주문 흐름과 동기화되지 않음

### SPA 동작
```js
history.pushState(...); // 금지
```
결제 흐름과 뒤로/앞으로 동작 깨짐

### React/Vue 런타임
```html
<script src="react.production.min.js"></script> <!-- 금지 -->
```
Hydration이 지원되지 않아 DOM 충돌 발생

### 치환코드 덮어쓰기
```js
el.innerHTML = "<span>New Name</span>"; // 금지
```
Cafe24 데이터 바인딩과 옵션 이벤트 파괴

### JS에서 가격/재고 로직
```js
price = base + option; // 금지
```
쿠폰, 세금, 등급과 충돌

### submit 또는 navigation 가로채기
```js
form.addEventListener("submit", (e) => e.preventDefault()); // 금지
```
결제 및 모바일 흐름 깨짐

## 안전한 JS 구조

```
/js/
  common.js
  product.js
  order.js
```

```js
// common.js
document.addEventListener("DOMContentLoaded", () => {
  initCommonUI();
});

// product.js
if (document.body.classList.contains("product-detail")) {
  initProductDetail();
}
```

## 사전 점검 체크리스트

- DOM 전용 동작인가?
- 데이터 fetch 없는가?
- submit 또는 navigation 가로채기 없는가?
- 상태 대신 클래스 토글인가?
- 치환코드 HTML이 보존되는가?

하나라도 "아니오"이면 패턴을 재작업한다.

## 한 줄 규칙

JS는 보이는 방식을 바꿀 수 있지만, 사용자가 구매하는 것, 가격, 또는 이동 경로를 바꿀 수 없다.
