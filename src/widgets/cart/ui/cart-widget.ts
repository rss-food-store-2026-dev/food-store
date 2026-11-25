import './cart-widget.css';
import { cartStore } from '../../../features/cart/index.js';
import type { CartItem, CartSummary } from '../../../features/cart/index.js';

export function createCartWidget(): HTMLElement {
  const cart = document.createElement('div');
  cart.classList.add('cart');

  const cartTitle = document.createElement('h2');
  cartTitle.classList.add('cart__title');
  cartTitle.textContent = 'Shopping Cart';

  const cartList = document.createElement('ul');
  cartList.classList.add('cart__list');

  const cartSummary = document.createElement('div');
  cartSummary.classList.add('cart__summary');

  cart.append(cartTitle, cartList, cartSummary);

  return cart;
}
