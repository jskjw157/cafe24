# HAAR Cafe24 Spec

This folder contains a Cafe24-ready HTML/CSS/Vanilla JS spec extracted from `haar/`. It is a design reference that will be ported into Cafe24 skin templates.

## Folder Structure

- `pages/` - standalone HTML pages (spec only)
- `partials/` - shared header/footer/menu HTML snippets
- `css/` - tokens, base, layout, and page styles
- `js/` - UI-only scripts (menu, modal, gallery, qty)
- `icons/` - SVG sprite (`icons.svg`)

## Pages

- `pages/index.html` (home)
- `pages/collection.html`
- `pages/product-detail.html`
- `pages/cart.html`
- `pages/checkout.html`
- `pages/account.html`
- `pages/account-orders.html`
- `pages/account-addresses.html`
- `pages/account-payment.html`
- `pages/account-password.html`
- `pages/login.html`
- `pages/register.html`
- `pages/wishlist.html`
- `pages/philosophy.html`

## Cafe24 Mapping

See `specs/haar-cafe24/PORTING_MAP.md` for view inventory and template mapping.

## Replacement Code Insertion Points

Replacement codes must be placed inside the correct Cafe24 module blocks. Use the official list in `doc/cafe24_api/design/replacement-codes.json`.

Common examples:

- Product list (module `product_listnormal` or `product_listmain`)
  - `{$image_medium}` (list image)
  - `{$product_name}`
  - `{$product_price}`
  - `{$product_link}`

- Product detail (module `product_detail`)
  - `{$product_name}`
  - `{$product_price}`
  - `{$discount_price}`
  - `{$product_custom}`
  - `{$product_qty}`

- Order/Cart (module `order_form`)
  - `{$product_price_total}`
  - `{$total_price}`

- Global
  - `{$currency}`

Do not move replacement codes outside their module blocks.

## JS Rules (Cafe24 Safe)

- UI-only DOM toggles (menu, modal, gallery, qty)
- No SPA routing
- No fetch/axios for product data
- Do not override server-rendered HTML

## CSS/JS Load Order

- Load custom CSS after module CSS
- Keep `<!--@css-->`, `<!--@js-->`, `<!--@import-->`, `<!--@contents-->` in Cafe24 templates

## Responsive Breakpoints

Breakpoints align with `tokens.css`:

- md: 48rem
- lg: 64rem
- xl: 80rem

## Assets

Spec asset URLs point to `/web/upload/haar/` paths. See `specs/haar-cafe24/ASSETS.md` for source URLs and hosting targets.
