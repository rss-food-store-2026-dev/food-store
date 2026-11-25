import './app/styles/main.css';
import { createAboutPage } from './pages/about/ui/about-page.js';
import { createCatalogWidget } from './widgets/catalog/ui/catalog-widget.js';
import type { AppRoute } from './widgets/header/ui/header.js';
import { createHeader } from './widgets/header/ui/header.js';
import { createCartWidget } from './widgets/cart/index.js';

function bootstrap(): void {
  const appRoot = document.getElementById('app');
  if (!appRoot) {
    throw new Error('Root container #app was not found in index.html');
  }

  const initialRoute: AppRoute = 'about';

  const mainContent = document.createElement('main');
  mainContent.id = 'main-content';
  mainContent.className = 'main-content';

  const aboutSection = createAboutPage();
  aboutSection.hidden = false;

  const catalogSection = document.createElement('section');
  catalogSection.id = 'catalog-root';
  catalogSection.hidden = true;

  const cartSection = document.createElement('section');
  cartSection.id = 'cart-root';
  cartSection.hidden = true;

  const routeSections: Readonly<Record<AppRoute, HTMLElement>> = {
    about: aboutSection,
    catalog: catalogSection,
    cart: cartSection,
  };

  const handleNavigate = (nextRoute: AppRoute): void => {
    const routes: readonly AppRoute[] = ['about', 'catalog', 'cart'];
    routes.forEach((route) => {
      routeSections[route].hidden = route !== nextRoute;
    });
  };

  const header = createHeader(initialRoute, handleNavigate);

  mainContent.append(aboutSection, catalogSection, cartSection);
  appRoot.append(header, mainContent);

  const mountedCatalogRoot = document.getElementById('catalog-root');
  if (!mountedCatalogRoot) {
    throw new Error('Catalog container #catalog-root was not found in DOM');
  }
  mountedCatalogRoot.append(createCatalogWidget());

  const mountedCartRoot = document.getElementById('cart-root');
  if (!mountedCartRoot) {
    throw new Error('Cart container #cart-root was not found in DOM');
  }
  mountedCartRoot.append(createCartWidget());
}

bootstrap();
