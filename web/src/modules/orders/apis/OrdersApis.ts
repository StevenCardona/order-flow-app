import { api } from '@/lib/apis/api';
import { buildPaginationQuery, type PaginationParams } from '@/lib/pagination';
import type { OrderPaginated, OrdersListFilters } from '../types/OrderPaginated';
import type { Order } from '../types/Orders';

const BASE_API = '/api/v1/orders';

export const ORDERS_APIS = {
  getPaginated: (params: PaginationParams<OrdersListFilters>) =>
    api.get<OrderPaginated>(`${BASE_API}/paginated?${buildPaginationQuery(params)}`),

  get: (id: string) => api.get<Order | null>(`${BASE_API}/${id}`),
};
