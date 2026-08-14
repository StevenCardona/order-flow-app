import type { PaginatedResult } from '@/lib/pagination';
import type { ShippingMethod } from './ShippingMethods';

export type ShippingMethodPaginated = PaginatedResult<ShippingMethod>;

export interface ShippingMethodsListFilters {
  isActive?: boolean;
  shippingCompany?: string;
}
