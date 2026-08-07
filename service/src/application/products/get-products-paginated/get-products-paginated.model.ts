import { PaginationRequest } from '@/infrastructure/pagination';

/** Optional filters for the paginated products list. */
export interface ProductsListFilters {
  categoryId?: string;
  isActive?: boolean;
}

/** Criteria passed to the repository for paginated product queries. */
export type ProductsPaginatedCriteria = ProductsListFilters & {
  searchTerm?: string;
};

/** Allowed orderBy fields for paginated products. */
export const PRODUCTS_ALLOWED_ORDER_BY = ['category', 'name', 'price', 'isActive', 'weight'] as const;

/** Pagination request for products, including optional filters. */
export type GetProductsPaginatedRequest = PaginationRequest<ProductsListFilters>;
