import type { OrderStatus } from '@/persistence/types/constants/order-status';

export type OrderSocketPayload = {
  orderId: string;
  orderNumber: string;
  status: OrderStatus;
  previousStatus?: OrderStatus;
};
