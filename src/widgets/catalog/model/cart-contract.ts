import type { Product } from '../../../entities/product/index.js';

export const CART_ADD_EVENT = 'cart:add' as const;

export const CART_BUTTON_ATTR = 'data-product-id' as const;

export interface CartAddEventDetail {
  readonly product: Product;
}
