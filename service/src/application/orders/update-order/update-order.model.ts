import type { OrderStatus, PaymentMethod } from '@/domain/orders/order.constants';

/** Line item for order update upsert (id present = update, absent = create). */
export interface UpdateOrderItemInput {
  id?: string;
  productId: string;
  quantity: number;
  observations?: string | null;
  variants?: Record<string, unknown> | null;
}

/** HTTP / use-case input for updating an order. */
export interface UpdateOrderDTO {
  clientId?: string;
  shippingMethodId?: string | null;
  shippingAddress?: string;
  shippingAddressDetails?: string | null;
  paymentMethod?: PaymentMethod;
  status?: OrderStatus;
  notes?: string | null;
  items?: UpdateOrderItemInput[];
  updatedBy: string | null;
}
