# Cafe24 전용 스킨의 현실 (전제 정리)

## 기술 제약

- NO: Next.js (서버/프레임워크 구조가 다름)
- NO: React / Mantine / Radix UI 직접 사용
- NO: Framer Motion 직접 사용
- OK: HTML / CSS / JS (jQuery 기반)
- OK: Cafe24 템플릿 치환코드 (예: {$product_name})

## 번역 원칙 (디자인 철학만 이식)

### 1) Tailwind 사고방식 -> 순수 CSS 디자인 토큰

- Tailwind 유틸리티를 그대로 쓰지 않고, 디자인 토큰을 CSS 변수로 정의한다.
- 컬러/여백/타이포 체계를 토큰화해서 일관성을 유지한다.

```css
:root {
  /* color */
  --color-bg: #f7f5f2;
  --color-text: #1c1c1c;
  --color-accent: #b9a48d;

  /* spacing */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 32px;
  --space-xl: 64px;

  /* typography */
  --font-body: 'Inter', sans-serif;
  --font-serif: 'Playfair Display', serif;
}
```

### 2) Radix UI -> 접근성 구조만 차용

- HTML semantic 구조를 우선하고 aria 속성을 수동 적용한다.
- Modal / Dropdown은 구조만 참고한다.

```html
<button aria-haspopup="dialog">상품 정보</button>
<div role="dialog" aria-modal="true">
```

### 3) Framer Motion -> CSS + 최소 JS

- 과한 JS 애니메이션은 피한다.
- CSS transition + opacity/transform 정도만 사용한다.

```css
.product-card {
  transition: transform 0.18s ease-out, opacity 0.18s ease-out;
}

.product-card:hover {
  transform: scale(1.02);
}
```

## Cafe24 "감각적인 악세사리 쇼핑몰" 전용 원칙

### UI 라이브러리 대신 써야 할 것

- 넓은 여백
- 큰 이미지
- 적은 텍스트
- 느린 인터랙션

### 절대 하면 안 되는 것

- 버튼 스타일 5개 이상
- 그림자 남발
- 카드 UI 남용
- 박스 테두리 과다

## 추천 구조 (실무 기준)

```
/skin
 ├─ css/
 │   ├─ tokens.css      # 디자인 토큰
 │   ├─ layout.css
 │   └─ product.css
 ├─ js/
 │   └─ interaction.js  # hover, fade 정도만
 └─ html/
     ├─ index.html
     └─ product.html
```

## 결론

- OK: Cafe24 전용 스킨으로 충분히 구현 가능
- NO: Next.js/Mantine 등을 그대로 사용하는 방식은 불가
- OK: Tailwind + Framer Motion의 "디자인 철학"을 CSS/JS로 번역하는 것이 정답
