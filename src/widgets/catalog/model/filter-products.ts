import type { Product, ProductCategory } from '../../../entities/product/index.js';

export type CategoryFilter = ProductCategory | 'all';

export const DEFAULT_CATEGORY_FILTER: CategoryFilter = 'all';

export const CATEGORY_LABELS: Readonly<Record<CategoryFilter, string>> = {
  all: 'All',
  'fruits-vegetables': 'Fruits & Vegetables',
  dairy: 'Dairy',
  bakery: 'Bakery',
  'meat-fish': 'Meat & Fish',
  beverages: 'Beverages',
};

export interface FilterCriteria {
  readonly searchQuery: string;
  readonly category: CategoryFilter;
  readonly maxPrice?: number | null;
}

export const DEFAULT_FILTER_CRITERIA: FilterCriteria = {
  searchQuery: '',
  category: DEFAULT_CATEGORY_FILTER,
  maxPrice: null,
};

export function filterProducts(products: readonly Product[], criteria: FilterCriteria): Product[] {
  const normalizedQuery = criteria.searchQuery.trim().toLowerCase();
  const { maxPrice } = criteria;

  return products.filter((product) => {
    const matchesCategory =
      criteria.category === DEFAULT_CATEGORY_FILTER || product.category === criteria.category;

    const matchesQuery =
      normalizedQuery === '' || product.name.toLowerCase().includes(normalizedQuery);

    const matchesPrice =
      maxPrice === undefined ||
      maxPrice === null ||
      Number.isNaN(maxPrice) ||
      product.price <= maxPrice;

    return matchesCategory && matchesQuery && matchesPrice;
  });
}
