export type StoreRoute =
  | { page: 'home' }
  | { page: 'product'; productId: string }
  | { page: 'cart' }
  | { page: 'checkout' }
  | { page: 'confirmation'; orderId?: string };

export type CategorySlug =
  | 'all'
  | 'men'
  | 'women'
  | 'outerwear'
  | 'tas'
  | 'sepatu'
  | 'aksesori';

export type FitPreference = 'Pas / Slim' | 'Santai / Regular' | 'Oversized';

export interface ProductColorOption {
  name: string;
  hex: string;
  borderClass?: string;
}

export interface ProductSizeOption {
  label: string;
  inStock: boolean;
}

export interface SizeChartRow {
  size: string;
  chest: number;
  shoulder: number;
  length: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  categoryLabel: string;
  breadcrumbGroup: string;
  breadcrumbSection: string;
  categories: Exclude<CategorySlug, 'all'>[];
  price: number;
  badge?: 'Baru' | 'Habis';
  soldOut?: boolean;
  description: string;
  image: string;
  gallery: { url: string; alt: string }[];
  colors: ProductColorOption[];
  sizes: ProductSizeOption[];
  defaultSize: string;
  materialAndFit: string;
  careInstructions: string;
  shippingNote: string;
  supportsFitCheck: boolean;
  fitKind: 'apparel' | 'footwear' | 'onesize';
  sizeChart?: SizeChartRow[];
  featuredSlot?: 'edit-tall' | 'edit-mid' | 'edit-top' | 'edit-bottom';
  inBestsellers?: boolean;
}

export interface CategoryItem {
  slug: Exclude<CategorySlug, 'all'>;
  name: string;
  countLabel: string;
  image: string;
  alt: string;
}

export interface FitProfile {
  heightCm: number;
  weightKg: number;
  preference: FitPreference;
  approvedSize: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  image: string;
  price: number;
  color: string;
  size: string;
  quantity: number;
  fitCheckApproved: boolean;
}

export interface CheckoutFormState {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  shippingMethod: 'regular' | 'express';
  paymentMethod: string;
}

export interface PlacedOrder {
  orderNumber: string;
  createdAt: string;
  customer: CheckoutFormState;
  items: CartItem[];
  subtotal: number;
  discount: number;
  promoCode: string | null;
  shippingFee: number;
  total: number;
}
