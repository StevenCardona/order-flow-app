import type { PaginationParams } from '@/lib/pagination';
import type { ProductsListFilters } from '../types/ProductPaginated';

export const ProductsKeys = {
  paginated: (params: PaginationParams<ProductsListFilters>) => ['products', 'paginated', params] as const,
  paginatedRoot: ['products', 'paginated'] as const,
  all: ['products', 'list'] as const,
  detail: (id: string) => ['products', id] as const,
};
