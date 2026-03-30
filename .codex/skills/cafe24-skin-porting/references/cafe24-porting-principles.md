# Cafe24 포팅 원칙

이 문서는 현대 프론트엔드 디자인을 카페24 스킨에 이식할 때의 이유와 권장 접근을 정리한다.

## 핵심 전제

카페24는 클라이언트 프레임워크가 아니라 **서버 템플릿 플랫폼**이다.
- HTML은 서버에서 렌더링된다.
- 데이터는 `{$product_name}` 같은 치환코드로 주입된다.
- 클라이언트 상태 관리가 주된 모델이 아니다.

따라서 React/Next 앱을 그대로 넣는 방식은 호환성과 지속성이 떨어진다.

## 권장 순서

1) Next.js(또는 다른 프레임워크)를 **디자인/UX 원본**으로만 사용한다.
- DOM 구조, 레이아웃, 인터랙션 의도만 유지한다.
- 컴포넌트 구조나 데이터 패칭 로직은 남기지 않는다.

2) **HTML/CSS/Vanilla JS**로 재구성한다.
- 이 단계가 핵심이다.
- 훅/상태는 최소한의 DOM 스크립트로 대체한다.

```html
<!-- Before (React) -->
<ProductTitle title={product.name} />

<!-- After (HTML) -->
<h1 class="product-title">상품명</h1>
```

```js
// Before
useState(), useEffect()

// After
document.querySelector(...)
```

3) 데이터를 **카페24 치환코드**로 교체한다.

```html
<h1>{$product_name}</h1>
<span>{$product_price}</span>
```

4) 카페24 스킨 트리에 배치한다.
- `index.html`
- `product/detail.html`
- `layout/basic/header.html`
- `layout/basic/footer.html`
- `layout/basic/css/*.css`
- `js/ui.js`

## 이 방식이 통하는 이유

- 예측 가능: 카페24 업데이트에 견고하다.
- 유지보수 가능: JS가 보조 수단으로 남는다.
- 호환성 보존: SEO/주문/회원 흐름을 유지한다.

## 금지 패턴

다음은 피한다.
- React 빌드 산출물 그대로 붙이기
- SPA hydration 시도
- 클라이언트에서 상품 데이터 재조회

## 한 줄 요약

카페24는 서버 템플릿 플랫폼이다. HTML/CSS/Vanilla JS로 재구성 후 치환코드와 모듈에 매핑한다.
