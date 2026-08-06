import { IPaginateRequest } from '@/infrastructure/types/paginate-request';

export interface ProductsListFilters {
  categoryId?: string;
  isActive?: boolean;
}

export const PRODUCTS_ALLOWED_ORDER_BY = [
  'category',
  'name',
  'price',
  'isActive',
  'weight',
] as const;

export type GetProductsPaginatedRequest = IPaginateRequest<ProductsListFilters>;
