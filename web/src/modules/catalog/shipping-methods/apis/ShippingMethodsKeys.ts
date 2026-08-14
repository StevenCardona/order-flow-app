import type { PaginationParams } from '@/lib/pagination';
import type { ShippingMethodsListFilters } from '../types/ShippingMethodPaginated';

export const ShippingMethodsKeys = {
  paginated: (params: PaginationParams<ShippingMethodsListFilters>) =>
    ['shipping-methods', 'paginated', params] as const,
  paginatedRoot: ['shipping-methods', 'paginated'] as const,
  all: ['shipping-methods', 'list'] as const,
  detail: (id: string) => ['shipping-methods', id] as const,
};
