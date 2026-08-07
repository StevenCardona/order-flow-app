import type { OrderStatus } from '@/domain/orders/order.constants';

export type OrderSocketPayload = {
  orderId: string;
  orderNumber: string;
  status: OrderStatus;
  previousStatus?: OrderStatus;
};
