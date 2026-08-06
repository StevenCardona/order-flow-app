import { PaginationRequest } from '@/infrastructure/types/pagination';

/** Optional filters for the paginated shipping methods list. */
export interface ShippingMethodsListFilters {
  isActive?: boolean;
  shippingCompany?: string;
}

/** Allowed orderBy fields for paginated shipping methods. */
export const SHIPPING_METHODS_ALLOWED_ORDER_BY = [
  'shippingCompany',
  'isActive',
  'price',
] as const;

/** Pagination request for shipping methods, including optional filters. */
export type GetShippingMethodsPaginatedRequest = PaginationRequest<ShippingMethodsListFilters>;
