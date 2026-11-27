import './header.css';
import { cartStore } from '../../../features/cart/index.js';
import logoUrl from '../../../shared/assets/logo.jpeg';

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

  const inner = document.createElement('div');
  inner.className = 'app-header__inner';

  const brandGroup = document.createElement('div');
  brandGroup.className = 'app-header__brand-group';

  const logo = document.createElement('img');
  logo.className = 'app-header__logo';
  logo.src = logoUrl;
  logo.alt = 'Food Store logo';
  logo.width = 32;
  logo.height = 32;

  const brand = document.createElement('span');
  brand.className = 'app-header__brand';
  brand.textContent = 'Food Store';

  brandGroup.append(logo, brand);

  const nav = document.createElement('nav');
  nav.className = 'app-nav';
  nav.setAttribute('aria-label', 'Main navigation');

  const buttons = new Map<AppRoute, HTMLButtonElement>();
  let cartBadge: HTMLSpanElement | null = null;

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

    const labelSpan = document.createElement('span');
    labelSpan.textContent = label;
    button.append(labelSpan);

    if (route === 'cart') {
      const badge = document.createElement('span');
      badge.className = 'app-nav__badge';
      badge.hidden = true;
      cartBadge = badge;
      button.append(badge);
    }

    button.addEventListener('click', () => {
      setActiveButton(route);
      onNavigate(route);
    });

    buttons.set(route, button);
    nav.append(button);
  });

  if (cartBadge !== null) {
    const badgeElement: HTMLSpanElement = cartBadge;
    cartStore.subscribe((_items, summary) => {
      const count = summary.totalItems;
      badgeElement.textContent = String(count);
      badgeElement.hidden = count === 0;
    });
  }

  setActiveButton(initialRoute);
  inner.append(brandGroup, nav);
  header.append(inner);

  return header;
}
