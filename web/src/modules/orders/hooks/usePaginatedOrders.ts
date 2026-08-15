import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { PaginationParams } from '@/lib/pagination';
import { ORDERS_APIS } from '../apis/OrdersApis';
import { OrdersKeys } from '../apis/OrdersKeys';
import type { OrdersListFilters } from '../types/OrderPaginated';

export function usePaginatedOrders(params: PaginationParams<OrdersListFilters>) {
  return useQuery({
    queryKey: OrdersKeys.paginated(params),
    queryFn: () => ORDERS_APIS.getPaginated(params),
    placeholderData: keepPreviousData,
  });
}
