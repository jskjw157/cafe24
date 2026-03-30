# HAAR View Inventory and Cafe24 Mapping

## View Inventory (App.tsx)

| ViewState | Source | Components | Notes |
| --- | --- | --- | --- |
| HOME | haar/App.tsx | None (layout-only) | Home view is a layout state; header/footer + atmosphere effects are shared. |
| COLLECTION | haar/components/CollectionView.tsx | FilterModal | Uses local filter state; spec should keep UI only. |
| PRODUCT_DETAIL | haar/components/ProductDetailView.tsx | None | Uses local product sample data. |
| CART | haar/components/CartView.tsx | None | Uses local cart sample data. |
| CHECKOUT | haar/components/CheckoutView.tsx | None | Checkout stepper is client-side in React. |
| ACCOUNT | haar/components/AccountView.tsx | OrderHistoryView, AddressesView, PaymentCardsView, ChangePasswordView | Contains guest login/register and account dashboard. |
| WISHLIST | haar/components/WishlistView.tsx | None | Wishlist UI with local data. |
| PHILOSOPHY | haar/types.ts only | None | ViewState exists but no UI implementation. |

## Account Subviews (AccountView)

| Subview | Source | Notes |
| --- | --- | --- |
| Guest Login | AccountView -> GuestView | Login form only; no real auth. |
| Guest Register | AccountView -> GuestView | Register CTA only. |
| Dashboard | AccountView -> AccountDetailsView | Member info form layout. |
| Order History | OrderHistoryView | List/detail style. |
| Addresses | AddressesView | Address list + add/edit layouts. |
| Payment Cards | PaymentCardsView | Card list layout only. |
| Change Password | ChangePasswordView | Change password layout only. |

## Spec to Cafe24 Mapping

| Spec Page | Source Component(s) | Cafe24 Template Target | Notes |
| --- | --- | --- | --- |
| pages/index.html | App.tsx (HOME) | index.html | Home modules to be decided later. |
| pages/collection.html | CollectionView, FilterModal | product/list.html | Use module product_listnormal. Filter UI is visual only. |
| pages/product-detail.html | ProductDetailView | product/detail.html | Use module product_detail. |
| pages/cart.html | CartView | order/basket.html | Use module Order_BasketPackage. |
| pages/checkout.html | CheckoutView | order/orderform.html | Map to order form modules. No custom submit handling. |
| pages/account.html | AccountView (Dashboard) | myshop/index.html | Dashboard UI only; avoid custom data logic. |
| pages/account-orders.html | OrderHistoryView | myshop/order/list.html | Order history list page. |
| pages/account-addresses.html | AddressesView | myshop/addr/list.html | Address list + register/modify pages if needed. |
| pages/account-payment.html | PaymentCardsView | custom myshop page | No default Cafe24 template; treat as optional. |
| pages/account-password.html | ChangePasswordView | member/change_passwd.html | Change password page. |
| pages/wishlist.html | WishlistView | myshop/wish_list.html | Wishlist list page. |
| pages/login.html | GuestView (login) | member/login.html | Login page. |
| pages/register.html | GuestView (register) | member/join.html | Registration page. |
| pages/philosophy.html | Not implemented | shopinfo/company.html | Optional brand story page. |

## Icon Strategy

Use inline SVG symbols for UI icons and keep brand icons as inline SVG in markup. Avoid CDN/runtime Iconify in the spec.

### UI Icons (from Iconify Tabler set)

- search (tabler:search)
- user (tabler:user)
- heart (tabler:heart)
- bag (tabler:shopping-bag)
- close (tabler:x)
- chevron-down (tabler:chevron-down)
- chevron-up (tabler:chevron-up)

Sprite file: `specs/haar-cafe24/icons/icons.svg`

Usage:
```
<svg class="icon">
  <use href="/icons/icons.svg#icon-search"></use>
</svg>
```

### Brand Icons

- CrossIcon (custom path in `haar/components/Icons.tsx`)
- BannerLogo (composed from CrossIcon + typography)
- AmbushStyleLogo (text)
- SmallLogoIcon (composed from CrossIcon)

## Partial Structure

- `partials/header-home.html`
- `partials/header-light.html`
- `partials/menu-overlay.html`
- `partials/footer-home.html`
- `partials/footer-light.html`
