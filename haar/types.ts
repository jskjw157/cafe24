
export interface BrandPhilosophy {
  title: string;
  description: string;
  motto: string;
}

export enum ViewState {
  HOME = 'HOME',
  COLLECTION = 'COLLECTION',
  PRODUCT_DETAIL = 'PRODUCT_DETAIL',
  CART = 'CART',
  PHILOSOPHY = 'PHILOSOPHY',
  ACCOUNT = 'ACCOUNT',
  WISHLIST = 'WISHLIST',
  CHECKOUT = 'CHECKOUT'
}

export enum CheckoutStep {
  SHIPPING = 'shipping',
  PAYMENT = 'payment',
  REVIEW = 'review',
  CONFIRMATION = 'confirmation'
}

export enum AccountSubView {
  DASHBOARD = 'dashboard',
  ORDER_HISTORY = 'order_history',
  ADDRESSES = 'addresses',
  PAYMENT_CARDS = 'payment_cards',
  CHANGE_PASSWORD = 'change_password',
  WISHLIST = 'wishlist'
}

export interface Product {
  id: number;
  name: string;
  price: string;
  priceValue: number;
  description?: string;
  material?: string;
  images: string[];
  sizes?: number[];
  color?: string;
}

export interface CartItem {
  id: number;
  product: Product;
  size: number;
  quantity: number;
}

export interface Address {
  id: string;
  firstName: string;
  lastName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

export interface PaymentCard {
  id: string;
  cardType: 'visa' | 'mastercard' | 'amex' | 'discover';
  last4: string;
  expiryMonth: string;
  expiryYear: string;
  cardholderName: string;
  isDefault: boolean;
}

export type OrderStatus = 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  product: Product;
  size: number;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  shippingAddress: Address;
  paymentMethod: string;
  trackingNumber?: string;
}

export interface ShippingInfo {
  email: string;
  firstName: string;
  lastName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
}

export interface PaymentInfo {
  method: 'card' | 'paypal' | 'bank';
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
  cardholderName?: string;
}
