import { PaginationRequest } from '@/infrastructure/types/pagination';
import type { OrderStatus } from '@/persistence/types/constants/order-status';
import type { PaymentMethod } from '@/persistence/types/constants/payment-method';

/** Optional filters for the paginated orders list. */
export interface OrdersListFilters {
  status?: OrderStatus;
  paymentMethod?: PaymentMethod;
  shippingMethodId?: string;
}

/**
 * Allowed orderBy query values for paginated orders.
 * API alias `price` maps to `totalPrice` in the use case.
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
