import { type Product } from '../../../entities/product/index.js';

export interface CartItem extends Product {
  readonly quantity: number;
}

export interface CartSummary {
  readonly totalItems: number;
  readonly subtotal: number;
  readonly discount: number;
  readonly total: number;
  readonly promoCode: string | null;
}

export type CartListener = (items: readonly CartItem[], summary: CartSummary) => void;
