import { api } from '@/lib/apis/api';
import { buildPaginationQuery, type PaginationParams } from '@/lib/pagination';
import type { OrderPaginated, OrdersListFilters } from '../types/OrderPaginated';
import type { CancelOrderDTO, CreateOrderDTO, Order, UpdateOrderDTO } from '../types/Orders';

const BASE_API = '/api/v1/orders';

export const ORDERS_APIS = {
  getPaginated: (params: PaginationParams<OrdersListFilters>) =>
    api.get<OrderPaginated>(`${BASE_API}/paginated?${buildPaginationQuery(params)}`),

  get: (id: string) => api.get<Order | null>(`${BASE_API}/${id}`),

  create: (body: CreateOrderDTO) => api.post<Order>(BASE_API, body),

  update: (id: string, body: UpdateOrderDTO) => api.patch<Order>(`${BASE_API}/${id}`, body),

  cancel: (id: string, body: CancelOrderDTO) => api.patch<Order>(`${BASE_API}/${id}/cancel`, body),
};
