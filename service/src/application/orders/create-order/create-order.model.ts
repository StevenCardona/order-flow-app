import type { PaymentMethod } from '@/domain/orders/order.constants';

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
