import type { PaginatedResult } from '@/lib/pagination';
import type { OrderListItem, OrderStatus, PaymentMethod } from './Orders';

export type OrderPaginated = PaginatedResult<OrderListItem>;

export interface OrdersListFilters {
  status?: OrderStatus;
  paymentMethod?: PaymentMethod;
  shippingMethodId?: string;
}
