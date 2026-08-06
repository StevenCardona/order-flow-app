import { IPaginateRequest } from '@/infrastructure/types/paginate-request';

export interface ShippingMethodsListFilters {
  isActive?: boolean;
  shippingCompany?: string;
}

export const SHIPPING_METHODS_ALLOWED_ORDER_BY = [
  'shippingCompany',
  'isActive',
  'price',
] as const;

export type GetShippingMethodsPaginatedRequest = IPaginateRequest<ShippingMethodsListFilters>;
