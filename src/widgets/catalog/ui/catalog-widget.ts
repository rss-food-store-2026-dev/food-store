import './catalog-widget.css';
import { PRODUCTS } from '../../../entities/product/index.js';
import type { Product } from '../../../entities/product/index.js';
import { cartStore } from '../../../features/cart/index.js';
import { CART_ADD_EVENT, CART_BUTTON_ATTR } from '../model/cart-contract.js';
import type { CartAddEventDetail } from '../model/cart-contract.js';
import {
  CATEGORY_LABELS,
  DEFAULT_CATEGORY_FILTER,
  DEFAULT_FILTER_CRITERIA,
  filterProducts,
} from '../model/filter-products.js';
import type { CategoryFilter, FilterCriteria } from '../model/filter-products.js';

const CATEGORY_OPTIONS: readonly CategoryFilter[] = [
  'all',
  'fruits-vegetables',
  'dairy',
  'bakery',
  'meat-fish',
  'beverages',
];

const ADD_FEEDBACK_DURATION_MS = 800;

function isCategoryFilter(value: string): value is CategoryFilter {
  return CATEGORY_OPTIONS.some((option) => option === value);
}

function parseMaxPrice(rawValue: string): number | null {
  const trimmed = rawValue.trim();
  if (trimmed === '') {
    return null;
  }
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return null;
  }
  return parsed;
}

function createProductCard(product: Product): HTMLElement {
  const card = document.createElement('article');
  card.className = 'product-card';

  const imageWrapper = document.createElement('div');
  imageWrapper.className = 'product-card__image-wrapper';

  const image = document.createElement('img');
  image.className = 'product-card__image';
  image.src = product.image;
  image.alt = product.name;
  image.loading = 'lazy';

  imageWrapper.append(image);

  const body = document.createElement('div');
  body.className = 'product-card__body';

  const categoryBadge = document.createElement('span');
  categoryBadge.className = 'product-card__badge';
  categoryBadge.classList.add(`product-card__badge--${product.category}`);
  categoryBadge.textContent = CATEGORY_LABELS[product.category];

  const title = document.createElement('h3');
  title.className = 'product-card__title';
  title.textContent = product.name;

  const description = document.createElement('p');
  description.className = 'product-card__description';
  description.textContent = product.description;

  const footer = document.createElement('div');
  footer.className = 'product-card__footer';

  const price = document.createElement('span');
  price.className = 'product-card__price';
  price.textContent = `$${product.price.toFixed(2)} / ${product.unit}`;

  const addButton = document.createElement('button');
  addButton.type = 'button';
  addButton.className = 'product-card__button btn-primary';
  addButton.textContent = 'Add to Cart';
  addButton.setAttribute(CART_BUTTON_ATTR, product.id);

  let feedbackTimerId: number | null = null;

  addButton.addEventListener('click', () => {
    cartStore.addItem(product);

    document.dispatchEvent(
      new CustomEvent<CartAddEventDetail>(CART_ADD_EVENT, {
        detail: { product },
      })
    );

    if (feedbackTimerId !== null) {
      window.clearTimeout(feedbackTimerId);
    }

    addButton.textContent = 'Added ✓';
    addButton.classList.add('product-card__button--added');

    feedbackTimerId = window.setTimeout(() => {
      addButton.textContent = 'Add to Cart';
      addButton.classList.remove('product-card__button--added');
      feedbackTimerId = null;
    }, ADD_FEEDBACK_DURATION_MS);
  });

  footer.append(price, addButton);
  body.append(categoryBadge, title, description, footer);
  card.append(imageWrapper, body);

  return card;
}

export function createCatalogWidget(): HTMLElement {
  const container = document.createElement('div');
  container.className = 'catalog';

  const heading = document.createElement('h2');
  heading.className = 'catalog__title';
  heading.textContent = 'Product Catalog';

  const controls = document.createElement('div');
  controls.className = 'catalog__controls';

  const searchInput = document.createElement('input');
  searchInput.type = 'search';
  searchInput.className = 'catalog__search';
  searchInput.placeholder = 'Search products...';
  searchInput.setAttribute('aria-label', 'Search products');

  const categorySelect = document.createElement('select');
  categorySelect.className = 'catalog__select';
  categorySelect.setAttribute('aria-label', 'Filter by category');

  CATEGORY_OPTIONS.forEach((value) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = CATEGORY_LABELS[value];
    categorySelect.append(option);
  });

  const maxPriceInput = document.createElement('input');
  maxPriceInput.type = 'number';
  maxPriceInput.min = '0';
  maxPriceInput.step = '0.5';
  maxPriceInput.className = 'catalog__price-input';
  maxPriceInput.placeholder = 'Max price ($)';
  maxPriceInput.setAttribute('aria-label', 'Maximum price');

  controls.append(searchInput, categorySelect, maxPriceInput);

  const counter = document.createElement('p');
  counter.className = 'catalog__counter';
  counter.setAttribute('aria-live', 'polite');

  const grid = document.createElement('div');
  grid.className = 'catalog__grid';

  let criteria: FilterCriteria = { ...DEFAULT_FILTER_CRITERIA };

  const resetFilters = (): void => {
    criteria = { ...DEFAULT_FILTER_CRITERIA };
    searchInput.value = '';
    categorySelect.value = DEFAULT_CATEGORY_FILTER;
    maxPriceInput.value = '';
    renderProducts();
  };

  const renderProducts = (): void => {
    const filtered = filterProducts(PRODUCTS, criteria);
    counter.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} products`;

    grid.replaceChildren();

    if (filtered.length === 0) {
      const emptyState = document.createElement('div');
      emptyState.className = 'catalog__empty';

      const emptyMessage = document.createElement('p');
      emptyMessage.className = 'catalog__empty-text';
      emptyMessage.textContent = 'No products match your filters.';

      const resetButton = document.createElement('button');
      resetButton.type = 'button';
      resetButton.className = 'catalog__reset-button btn-secondary';
      resetButton.textContent = 'Reset filters';
      resetButton.addEventListener('click', resetFilters);

      emptyState.append(emptyMessage, resetButton);
      grid.append(emptyState);
      return;
    }

    const cards = filtered.map((product) => createProductCard(product));
    grid.append(...cards);
  };

  searchInput.addEventListener('input', () => {
    criteria = {
      ...criteria,
      searchQuery: searchInput.value,
    };
    renderProducts();
  });

  categorySelect.addEventListener('change', () => {
    const selectedValue = categorySelect.value;
    if (isCategoryFilter(selectedValue)) {
      criteria = {
        ...criteria,
        category: selectedValue,
      };
      renderProducts();
    }
  });

  maxPriceInput.addEventListener('input', () => {
    criteria = {
      ...criteria,
      maxPrice: parseMaxPrice(maxPriceInput.value),
    };
    renderProducts();
  });

  renderProducts();
  container.append(heading, controls, counter, grid);

  return container;
}
