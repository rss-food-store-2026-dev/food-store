import './cart-widget.css';
import { cartStore } from '../../../features/cart/index.js';
import type { CartItem, CartSummary } from '../../../features/cart/index.js';

function createCartItemRow(item: CartItem): HTMLElement {
  const cartItem = document.createElement('li');
  cartItem.classList.add('cart__item', 'item-cart');

  const itemCartImage = document.createElement('img');
  itemCartImage.classList.add('item-cart__image');
  itemCartImage.src = item.image;
  itemCartImage.alt = item.name;
  itemCartImage.loading = 'lazy';

  const itemCartInfo = document.createElement('div');
  itemCartInfo.classList.add('item-cart__info');

  const itemCartTitle = document.createElement('h3');
  itemCartTitle.classList.add('item-cart__title');
  itemCartTitle.textContent = item.name;

  const itemCartPrice = document.createElement('span');
  itemCartPrice.classList.add('item-cart__price');
  itemCartPrice.textContent = `$${item.price.toFixed(2)} / ${item.unit}`;

  itemCartInfo.append(itemCartTitle, itemCartPrice);

  const itemCartControls = document.createElement('div');
  itemCartControls.classList.add('item-cart__controls');

  const decrementBtn = document.createElement('button');
  decrementBtn.type = 'button';
  decrementBtn.classList.add('item-cart__qty-btn');
  decrementBtn.textContent = '-';
  decrementBtn.setAttribute('aria-label', `Decrease quantity of ${item.name}`);
  decrementBtn.addEventListener('click', () => {
    cartStore.updateQuantity(item.id, item.quantity - 1);
  });

  const itemCartQty = document.createElement('span');
  itemCartQty.classList.add('item-cart__qty');
  itemCartQty.textContent = String(item.quantity);

  const incrementBtn = document.createElement('button');
  incrementBtn.type = 'button';
  incrementBtn.classList.add('item-cart__qty-btn');
  incrementBtn.textContent = '+';
  incrementBtn.setAttribute('aria-label', `Increase quantity of ${item.name}`);
  incrementBtn.addEventListener('click', () => {
    cartStore.updateQuantity(item.id, item.quantity + 1);
  });

  itemCartControls.append(decrementBtn, itemCartQty, incrementBtn);

  const itemCartSubtotal = document.createElement('span');
  itemCartSubtotal.classList.add('item-cart__subtotal');
  itemCartSubtotal.textContent = `$${(item.price * item.quantity).toFixed(2)}`;

  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.classList.add('item-cart__remove');
  removeBtn.textContent = 'Remove';
  removeBtn.setAttribute('aria-label', `Remove ${item.name} from cart`);
  removeBtn.addEventListener('click', () => {
    cartStore.removeItem(item.id);
  });

  cartItem.append(itemCartImage, itemCartInfo, itemCartControls, itemCartSubtotal, removeBtn);

  return cartItem;
}

export function createCartWidget(): HTMLElement {
  const cart = document.createElement('div');
  cart.classList.add('cart');

  const cartTitle = document.createElement('h2');
  cartTitle.classList.add('cart__title');
  cartTitle.textContent = 'Shopping Cart';

  const cartList = document.createElement('ul');
  cartList.classList.add('cart__list');

  const cartSummary = document.createElement('div');
  cartSummary.classList.add('cart__summary', 'summary-cart');

  const render = (items: readonly CartItem[], summary: CartSummary): void => {
    cartList.replaceChildren();
    cartSummary.replaceChildren();

    if (items.length === 0) {
      const cartItemEmpty = document.createElement('li');
      cartItemEmpty.classList.add('cart__item--empty');
      cartItemEmpty.textContent = 'Your cart is empty.';
      cartList.append(cartItemEmpty);
      return;
    } else {
      items.forEach((item) => {
        cartList.append(createCartItemRow(item));
      });

      const cartSummaryPromo = document.createElement('div');
      cartSummaryPromo.classList.add('summary-cart__promo');

      const cartSummaryInput = document.createElement('input');
      cartSummaryInput.classList.add('summary-cart__input');
      cartSummaryInput.type = 'text';
      cartSummaryInput.placeholder = 'Promo code (SAVE10, FRESH20)';

      const cartSummaryApply = document.createElement('button');
      cartSummaryApply.classList.add('summary-cart__apply');
      cartSummaryApply.textContent = 'Apply';
      cartSummaryApply.type = 'button';
      cartSummaryApply.addEventListener('click', () =>
        cartStore.applyPromoCode(cartSummaryInput.value)
      );
      cartSummaryPromo.append(cartSummaryInput, cartSummaryApply);

      if (summary.promoCode !== null) {
        const cartSummaryPromoTag = document.createElement('span');
        cartSummaryPromoTag.classList.add('summary-cart__promo-tag');
        cartSummaryPromoTag.textContent = `Applied: ${summary.promoCode}`;
        cartSummaryPromo.append(cartSummaryPromoTag);
      }

      const cartSummaryTotal = document.createElement('div');
      cartSummaryTotal.classList.add('summary-cart__totals');

      const cartSummarySubtotal = document.createElement('p');
      cartSummarySubtotal.classList.add('summary-cart__row');
      cartSummarySubtotal.textContent = `Subtotal: $${summary.subtotal.toFixed(2)}`;
      cartSummaryTotal.append(cartSummarySubtotal);

      if (summary.discount > 0) {
        const cartSummaryDiscount = document.createElement('p');
        cartSummaryDiscount.classList.add('summary-cart__row');
        cartSummaryDiscount.textContent = `Discount: -$${summary.discount.toFixed(2)}`;
        cartSummaryTotal.append(cartSummaryDiscount);
      }

      const cartSummaryAllPrice = document.createElement('p');
      cartSummaryAllPrice.classList.add('summary-cart__all-price');
      cartSummaryAllPrice.textContent = `Total: $${summary.total.toFixed(2)}`;
      cartSummaryTotal.append(cartSummaryAllPrice);

      const cartSummaryClear = document.createElement('button');
      cartSummaryClear.classList.add('summary-cart__clear');
      cartSummaryClear.type = 'button';
      cartSummaryClear.textContent = 'Clear Cart';
      cartSummaryClear.addEventListener('click', () => cartStore.clearCart());
      cartSummary.append(cartSummaryPromo, cartSummaryTotal, cartSummaryClear);
    }
  };
  cartStore.subscribe(render);
  cart.append(cartTitle, cartList, cartSummary);

  return cart;
}
