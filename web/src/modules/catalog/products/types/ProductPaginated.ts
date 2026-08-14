import type { PaginatedResult } from '@/lib/pagination';
import type { Product } from './Products';

export type ProductPaginated = PaginatedResult<Product>;

export interface ProductsListFilters {
  isActive?: boolean;
  categoryId?: string;
}
