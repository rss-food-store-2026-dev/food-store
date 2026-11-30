import { describe, expect, it } from 'vitest';
import { createCartStore } from '../src/features/cart/model/cart-store.js';

describe('applyPromoCode', () => {
  it('apply valid SAVE10', () => {
    const store = createCartStore();
    const result = store.applyPromoCode('SAVE10');
    expect(result).toBe(true);
    expect(store.getSummary().promoCode).toBe('SAVE10');
  });
  it('normalize to uppercase', () => {
    const store = createCartStore();
    const result = store.applyPromoCode('  SavE10   ');
    expect(result).toBe(true);
    expect(store.getSummary().promoCode).toBe('SAVE10');
  });
  it('check for Null', () => {
    const store = createCartStore();
    const result = store.applyPromoCode('');
    expect(result).toBe(false);
    expect(store.getSummary().promoCode).toBeNull();
  });
});
