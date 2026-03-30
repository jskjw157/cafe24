# Cafe24 API & 스킨 개발 요약

> AI 에이전트용 핵심 레퍼런스 (토큰 최적화)

## 통계

| 항목 | 수량 |
|------|------|
| API 엔드포인트 | 130개 |
| 치환코드 | 165개 |
| 모듈 | 58개 |

---

## 1. API 개요

### Admin API
- **인증**: OAuth 2.0
- **기본 URL**: `https://{mall_id}.cafe24api.com/api/v2/admin`
- **주요 리소스**: Products, Orders, Customers, Categories, Coupons, Shipping, Payments, Reviews, Webhooks

### Front API
- **인증**: client_id만 필요
- **기본 URL**: `https://{mall_id}.cafe24api.com/api/v2/front`
- **용도**: 상품 조회, 장바구니, 위시리스트

### 주요 Scope
```
mall.read_product, mall.write_product
mall.read_order, mall.write_order
mall.read_customer, mall.write_customer
mall.read_promotion, mall.write_promotion
mall.read_application, mall.write_application
```

---

## 2. 치환코드 Quick Reference

### 상품 이미지 (목록 페이지용)
| 변수 | 설명 | 모듈 |
|------|------|------|
| `{$image_big}` | 대표 이미지 | product_listmain |
| `{$image_medium}` | 중간 이미지 | product_listmain |
| `{$image_tiny}` | 축소 이미지 | product_listmain |
| `{$image_small}` | 썸네일 | product_listmain |

### 상품 이미지 (상세 페이지용)
| 변수 | 설명 | 모듈 |
|------|------|------|
| `{$big_img}` | 대표 이미지 | product_detail |
| `{$medium_img}` | 중간 이미지 | product_detail |
| `{$tiny_img}` | 축소 이미지 | product_detail |
| `{$small_img}` | 썸네일 | product_detail |

### 상품 정보
| 변수 | 설명 |
|------|------|
| `{$product_name}` | 상품명 |
| `{$product_price}` | 판매가 |
| `{$product_custom}` | 정가 (시중가) |
| `{$discount_price}` | 할인가 |
| `{$discount_rate}` | 할인율 (%) |
| `{$product_no}` | 상품 번호 |
| `{$prd_detail}` | 상세 설명 (HTML) |
| `{$product_summary}` | 간략 설명 |
| `{$soldout}` | 품절 여부 (T/F) |
| `{$review_cnt}` | 리뷰 수 |

### 레이아웃/쇼핑몰
| 변수 | 설명 |
|------|------|
| `{$mall_name}` | 쇼핑몰 이름 |
| `{$mall_logo}` | 로고 이미지 |
| `{$company_name}` | 회사명 |
| `{$is_logged}` | 로그인 여부 (T/F) |
| `{$cart_count}` | 장바구니 수량 |

### 회원 정보
| 변수 | 설명 |
|------|------|
| `{$name}` | 회원 이름 |
| `{$id}` | 회원 아이디 |
| `{$grade_name}` | 회원 등급 |
| `{$total_point}` | 적립금 |
| `{$total_coupon}` | 쿠폰 수 |

### 주문 정보
| 변수 | 설명 |
|------|------|
| `{$order_id}` | 주문 번호 |
| `{$order_date}` | 주문 일시 |
| `{$total_price}` | 총 금액 |
| `{$shipping_fee}` | 배송비 |
| `{$order_status}` | 주문 상태 |

---

## 3. 모듈 시스템

**중요**: 치환코드는 반드시 해당 모듈 안에서 사용해야 합니다.

### 주요 모듈 매핑

| 모듈명 | 페이지 | 용도 |
|--------|--------|------|
| `product_listmain` | index.html | 메인 상품 목록 |
| `product_listnormal` | list.html | 카테고리 상품 목록 |
| `product_detail` | detail.html | 상품 상세 |
| `order_basket` | cart.html | 장바구니 |
| `order_form` | order.html | 주문서 |
| `member_login` | login.html | 로그인 |
| `member_join` | join.html | 회원가입 |
| `board_list` | board_list.html | 게시판 목록 |
| `Layout_LogoTop` | all | 헤더/로고 |
| `Layout_category` | all | 카테고리 메뉴 |
| `xans-layout-footer` | all | 푸터 |

### 모듈 사용 예시

```html
<!-- 상품 목록 (index.html) -->
<div module="product_listmain">
  <ul>
    <li>
      <a href="{$product_link}">
        <img src="{$image_medium}" alt="{$product_name}">
        <span class="name">{$product_name}</span>
        <span class="price">{$product_price}원</span>
      </a>
    </li>
  </ul>
</div>

<!-- 상품 상세 (detail.html) -->
<div module="product_detail">
  <div class="image"><img src="{$big_img}"></div>
  <h1>{$product_name}</h1>
  <p class="price">{$product_price}원</p>
  <div class="desc">{$prd_detail}</div>
</div>
```

---

## 4. 조건문 문법

```html
<!-- if 문 -->
<!--@if({$soldout}=='T')-->
  <span class="sold-out">품절</span>
<!--@endif-->

<!-- if-else 문 -->
<!--@if({$is_logged}=='T')-->
  <a href="{$logout_link}">로그아웃</a>
<!--@else-->
  <a href="{$login_link}">로그인</a>
<!--@endif-->

<!-- 반복문 -->
<!--@for(count:5)-->
  {$product_item}
<!--@endfor-->
```

---

## 5. 파일 임포트

```html
<!-- 레이아웃 파일 임포트 -->
<!--@import("/layout/top.html")-->
<main>콘텐츠</main>
<!--@import("/layout/bottom.html")-->

<!-- 모듈 파일 임포트 -->
<!--@import("/product/sidebar.html")-->
```

---

## 6. 주요 API 엔드포인트

### Products
```
GET    /api/v2/admin/products           상품 목록
GET    /api/v2/admin/products/{no}      상품 상세
POST   /api/v2/admin/products           상품 등록
PUT    /api/v2/admin/products/{no}      상품 수정
DELETE /api/v2/admin/products/{no}      상품 삭제
```

### Orders
```
GET    /api/v2/admin/orders             주문 목록
GET    /api/v2/admin/orders/{id}        주문 상세
PUT    /api/v2/admin/orders/{id}        주문 상태 변경
POST   /api/v2/admin/orders/{id}/shipments  배송 등록
```

### Customers
```
GET    /api/v2/admin/customers          회원 목록
GET    /api/v2/admin/customers/{id}     회원 상세
POST   /api/v2/admin/customers/{id}/points  적립금 지급
POST   /api/v2/admin/customers/{id}/coupons 쿠폰 발급
```

### Webhooks
```
GET    /api/v2/admin/webhooks           웹훅 목록
POST   /api/v2/admin/webhooks           웹훅 등록
DELETE /api/v2/admin/webhooks/{no}      웹훅 삭제
```

---

## 7. 참고 링크

- [Admin API 문서](https://developers.cafe24.com/docs/en/api/admin/)
- [Front API 문서](https://developers.cafe24.com/docs/en/api/front/)
- [스마트디자인 서포트](https://sdsupport.cafe24.com)
- [치환코드 가이드](https://sdsupport.cafe24.com/board/tip/read.html?no=401&board_no=6)

---

**Last Updated**: 2026-01-04
**Version**: 2.0
