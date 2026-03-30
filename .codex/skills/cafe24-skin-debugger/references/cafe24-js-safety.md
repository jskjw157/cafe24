# Cafe24 JS Safety Guide

Use this when JS changes break pages or when deciding whether a pattern is safe.

## Source Status

This guide is practice-based and not explicitly documented in doc/cafe24_api. Use it as operational guardrails.

## JS role in Cafe24

JS is UI-only. It must not act as a data source, state manager, or page controller.

## Allowed patterns (safe)

### DOM-only interactions
- Tabs, accordions, modals, toggles, dropdowns.
- No effect on page flow or replacement codes.

```js
document.querySelector(".tab").addEventListener("click", () => {
  document.body.classList.toggle("is-open");
});
```

### Class toggle pattern
- JS sets state by class only.
- CSS renders the state.

```js
element.classList.add("active");
element.classList.remove("active");
```

### Simple UI libraries (DOM-based)
- Swiper, Flickity, vanilla datepicker, lightbox.
- No React/Vue dependency.

```html
<script src="/js/swiper.min.js"></script>
```

```js
new Swiper(".slider", { loop: true });
```

### Page-scoped initialization
- Run JS only on specific pages.

```js
if (document.body.classList.contains("product-detail")) {
  initProductPage();
}
```

### Cafe24 globals
- Reading Cafe24-provided globals is fine.

```js
if (window.EC_FRONT_JS_CONFIG_SHOP?.language === "ko_KR") {
  // locale logic
}
```

## Boundary patterns (allowed with constraints)

### Quantity buttons
- Update the existing quantity input value only.
- Do not change calculation logic.

### Option UI customization
- Styling and selection UI only.
- Do not recompute prices or rebuild option data.

### Form UX enhancements
- Placeholder, focus control, inline messages.
- Do not rename fields or intercept submit.

### Scroll-based UI
- Add/remove classes on scroll.
- Do not create or fetch content.

## Forbidden patterns (breaks flows)

### Re-fetching product data
```js
fetch("/api/product/123"); // forbidden
```
Breaks pricing, options, member tiers, and SEO.

### State management
```js
let state = { qty: 1 }; // forbidden
```
State resets across pages and desyncs order flow.

### SPA behavior
```js
history.pushState(...); // forbidden
```
Breaks checkout flow and back/forward behavior.

### React/Vue runtime
```html
<script src="react.production.min.js"></script> <!-- forbidden -->
```
Hydration is not supported and causes DOM conflicts.

### Overwriting replacement codes
```js
el.innerHTML = "<span>New Name</span>"; // forbidden
```
Destroys Cafe24 data bindings and option events.

### Price/stock logic in JS
```js
price = base + option; // forbidden
```
Conflicts with coupons, taxes, and tiers.

### Intercepting submit or navigation
```js
form.addEventListener("submit", (e) => e.preventDefault()); // forbidden
```
Breaks payment and mobile flow.

## Safe JS structure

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

## Preflight checklist

- DOM-only behavior?
- No data fetch?
- No submit or navigation interception?
- Class toggle instead of state?
- Replacement code HTML preserved?

If any answer is "no", rework the pattern.

## One-line rule

JS can change how things look, not what the user buys, what it costs, or where it goes.
