import type { OrderChartTotals } from '@/application/orders/shared/order.chart';
import type { OrderStatus } from '@/persistence/types/constants/order-status';
import type { PaymentMethod } from '@/persistence/types/constants/payment-method';

/** Line item payload accepted when creating an order. */
export interface CreateOrderItemInput {
  productId: string;
  quantity: number;
  observations?: string | null;
  variants?: Record<string, unknown> | null;
}

/** HTTP / use-case input for creating an order with nested items. */
export interface CreateOrderDTO {
  idempotencyKey: string;
  clientId: string;
  shippingMethodId?: string | null;
  shippingAddress: string;
  shippingAddressDetails?: string | null;
  paymentMethod: PaymentMethod;
  notes?: string | null;
  items: CreateOrderItemInput[];
  createdBy: string;
}

/** Persisted line shape after prices/totals are resolved in the use case. */
export interface CreateOrderItemPersist {
  productId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  observations?: string | null;
  variants?: Record<string, unknown> | null;
  createdBy: string;
}

/** Repository create payload with generated order number and chart totals. */
export interface CreateOrderPersistDTO {
  orderNumber: string;
  idempotencyKey: string;
  clientId: string;
  shippingMethodId?: string | null;
  shippingAddress: string;
  shippingAddressDetails?: string | null;
  paymentMethod: PaymentMethod;
  status?: OrderStatus;
  notes?: string | null;
  createdBy: string;
  totals: OrderChartTotals;
  items: CreateOrderItemPersist[];
}
