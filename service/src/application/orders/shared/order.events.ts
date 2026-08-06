import {
  emitOrderCreated,
  emitOrderStatusChanged,
} from '@/infrastructure/sockets';
import type { OrderStatus } from '@/persistence/types/constants/order-status';

/** Minimal order shape required to emit socket notifications. */
export type OrderEventSource = {
  id: string;
  orderNumber: string;
  status: OrderStatus;
};

/**
 * Notifies the orders room that a new order was created (pending).
 */
export function notifyOrderCreated(order: OrderEventSource): void {
  emitOrderCreated({
    orderId: order.id,
    orderNumber: order.orderNumber,
    status: order.status,
  });
}

/**
 * Notifies the orders room when an order status changes.
 * Skips emission when status did not change.
 */
export function notifyOrderStatusChanged(
  order: OrderEventSource,
  previousStatus: OrderStatus,
): void {
  if (order.status === previousStatus) {
    return;
  }

  emitOrderStatusChanged({
    orderId: order.id,
    orderNumber: order.orderNumber,
    status: order.status,
    previousStatus,
  });
}
