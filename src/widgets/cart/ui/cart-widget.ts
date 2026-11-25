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

  
  const render = (items: readonly CartItem[], _summary:CartSummary):void=> {
	  cartList.replaceChildren()
	  
	  if(items.length === 0){
		const cartItemEmpty = document.createElement('li')
		cartItemEmpty.classList.add('cart__item--empty');
		cartItemEmpty.textContent = 'Your cart is empty.';
		cartList.append(cartItemEmpty);
		return
	} else {
		items.forEach((item)=>{
		const cartItem = document.createElement('li')
		cartItem.classList.add('cart__item')
		cartItem.textContent = item.name
		cartList.append(cartItem)
		})
	}
  }
  cartStore.subscribe(render)
  cart.append(cartTitle, cartList, cartSummary);

  return cart;
}
