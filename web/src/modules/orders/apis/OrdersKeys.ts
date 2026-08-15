import type { PaginationParams } from '@/lib/pagination';
import type { OrdersListFilters } from '../types/OrderPaginated';

export const OrdersKeys = {
  paginated: (params: PaginationParams<OrdersListFilters>) => ['orders', 'paginated', params] as const,
  paginatedRoot: ['orders', 'paginated'] as const,
  detail: (id: string) => ['orders', id] as const,
};
