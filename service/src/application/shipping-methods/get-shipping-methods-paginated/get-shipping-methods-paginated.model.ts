import { PaginationRequest } from '@/infrastructure/pagination';

/** Optional filters for the paginated shipping methods list. */
export interface ShippingMethodsListFilters {
  isActive?: boolean;
  shippingCompany?: string;
}

/** Criteria passed to the repository for paginated shipping-method queries. */
export type ShippingMethodsPaginatedCriteria = ShippingMethodsListFilters & {
  searchTerm?: string;
};

/** Allowed orderBy fields for paginated shipping methods. */
export const SHIPPING_METHODS_ALLOWED_ORDER_BY = ['shippingCompany', 'isActive', 'price'] as const;

/** Pagination request for shipping methods, including optional filters. */
export type GetShippingMethodsPaginatedRequest = PaginationRequest<ShippingMethodsListFilters>;
