import type { Product } from '../../../entities/product/index.js';
import type { CartItem, CartListener, CartSummary } from './types.js';
import { loadCartFromStorage, saveCartToStorage } from './storage.js';

const PROMO_CODES: Readonly<Record<string, number>> = {
  SAVE10: 0.1,
  FRESH20: 0.2,
};

export function createCartStore() {
  let items: CartItem[] = loadCartFromStorage();
  let promoCode: string | null = null;
  const listeners = new Set<CartListener>();

  function calculateSummary(): CartSummary {
    const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = items.reduce((acc, item) => acc + item.quantity * item.price, 0);
    const discountRate = promoCode !== null ? (PROMO_CODES[promoCode] ?? 0) : 0;
    const discount = subtotal * discountRate;
    const total = subtotal - discount;
    return { totalItems, subtotal, discount, total, promoCode };
  }
  function notify(): void {
    saveCartToStorage(items);
    const summary = calculateSummary();
    listeners.forEach((listener) => listener([...items], summary));
  }
  function addItem(product: Product, quantity = 1): void {
    const exist = items.some((item) => item.id === product.id);
    if (exist) {
      items = items.map((item) => {
        if (item.id === product.id) {
          return { ...item, quantity: item.quantity + quantity };
        } else {
          return item;
        }
      });
    } else {
      items = [...items, { ...product, quantity }];
    }
    notify();
  }
  function removeItem(productId: string): void {
    items = items.filter((item) => item.id !== productId);
    notify();
  }
  function updateQuantity(productId: string, quantity: number): void {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    } else {
      items = items.map((item) => {
        if (item.id === productId) {
          return { ...item, quantity };
        } else {
          return item;
        }
      });
    }
    notify();
  }
  function clearCart(): void {
    items = [];
    promoCode = null;
    notify();
  }
  function applyPromoCode(code: string): boolean {
    const normalized = code.trim().toUpperCase();
    if (PROMO_CODES[normalized] === undefined) {
      return false;
    } else {
      promoCode = normalized;
      notify();
      return true;
    }
  }
  function getItems(): readonly CartItem[] {
    return [...items];
  }
  function getSummary(): CartSummary {
    return calculateSummary();
  }
  function subscribe(listener: CartListener): () => void {
    listeners.add(listener);
    listener([...items], calculateSummary());
    return () => listeners.delete(listener);
  }
  return {
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    applyPromoCode,
    getItems,
    getSummary,
    subscribe,
  };
}

export const cartStore = createCartStore();
