import './header.css';
import { cartStore } from '../../../features/cart/index.js';

export type AppRoute = 'about' | 'catalog' | 'cart';

interface NavItem {
  readonly route: AppRoute;
  readonly label: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { route: 'about', label: 'About' },
  { route: 'catalog', label: 'Catalog' },
  { route: 'cart', label: 'Cart' },
];

export function createHeader(
  initialRoute: AppRoute,
  onNavigate: (route: AppRoute) => void
): HTMLElement {
  const header = document.createElement('header');
  header.className = 'app-header';

  const brand = document.createElement('span');
  brand.className = 'app-header__brand';
  brand.textContent = 'Food Store';

  const nav = document.createElement('nav');
  nav.className = 'app-nav';
  nav.setAttribute('aria-label', 'Main navigation');

  const buttons = new Map<AppRoute, HTMLButtonElement>();

  const setActiveButton = (activeRoute: AppRoute): void => {
    buttons.forEach((button, route) => {
      const isActive = route === activeRoute;
      button.classList.toggle('app-nav__button--active', isActive);
      if (isActive) {
        button.setAttribute('aria-current', 'page');
      } else {
        button.removeAttribute('aria-current');
      }
    });
  };

  NAV_ITEMS.forEach(({ route, label }) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'app-nav__button';
    button.textContent = label;

    button.addEventListener('click', () => {
      setActiveButton(route);
      onNavigate(route);
    });

    buttons.set(route, button);
    nav.append(button);
  });

  const cartButton = buttons.get('cart');
  if (cartButton) {
    cartStore.subscribe((_items, summary) => {
      cartButton.textContent = summary.totalItems > 0 ? `Cart (${summary.totalItems})` : 'Cart';
    });
  }

  setActiveButton(initialRoute);
  header.append(brand, nav);

  return header;
}
