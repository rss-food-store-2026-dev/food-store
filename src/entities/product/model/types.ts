export type ProductCategory = 'fruits-vegetables' | 'dairy' | 'bakery' | 'meat-fish' | 'beverages';

export interface Product {
  readonly id: string;
  readonly name: string;
  readonly category: ProductCategory;
  readonly price: number;
  readonly unit: string;
  readonly description: string;
  readonly image: string;
}
