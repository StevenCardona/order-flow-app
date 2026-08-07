import { PaginationRequest } from '@/infrastructure/pagination';
import type { OrderStatus, PaymentMethod } from '@/domain/orders/order.constants';

/** Optional filters for the paginated orders list. */
export interface OrdersListFilters {
  status?: OrderStatus;
  paymentMethod?: PaymentMethod;
  shippingMethodId?: string;
}

/** Criteria passed to the repository for paginated order queries. */
export type OrdersPaginatedCriteria = OrdersListFilters & {
  searchTerm?: string;
};

/**
 * Allowed orderBy query values for paginated orders.
 * API alias `price` maps to `totalPrice` in persistence.
 */
export const ORDERS_ALLOWED_ORDER_BY = [
  'price',
  'totalPrice',
  'shippingMethod',
  'orderNumber',
  'createdAt',
  'status',
] as const;

/** Pagination request for orders, including optional filters. */
export type GetOrdersPaginatedRequest = PaginationRequest<OrdersListFilters>;
