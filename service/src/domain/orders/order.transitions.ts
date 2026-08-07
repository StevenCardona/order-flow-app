import { OrderStatus } from './order.constants';

/** Statuses from which an order may be cancelled via the cancel endpoint. */
export const CANCELLABLE_STATUSES = new Set<OrderStatus>([
  OrderStatus.PENDING,
  OrderStatus.PROCESSING,
]);

/**
 * Forward-only status transitions allowed on update (not including cancel).
 * Cancelled is never a target here — use the cancel endpoint.
 */
export const ALLOWED_TRANSITIONS: Record<OrderStatus, readonly OrderStatus[]> = {
  [OrderStatus.PENDING]: [OrderStatus.PROCESSING],
  [OrderStatus.PROCESSING]: [OrderStatus.SHIPPED],
  [OrderStatus.SHIPPED]: [OrderStatus.DELIVERED],
  [OrderStatus.DELIVERED]: [],
  [OrderStatus.CANCELLED]: [],
};

export function isOrderCancellable(status: OrderStatus): boolean {
  return CANCELLABLE_STATUSES.has(status);
}

export function canTransitionOrderStatus(from: OrderStatus, to: OrderStatus): boolean {
  if (from === to) return true;
  return ALLOWED_TRANSITIONS[from].includes(to);
}

/** Spanish message when cancel is not allowed for the current status. */
export function orderNotCancellableMessage(status: OrderStatus): string {
  if (status === OrderStatus.CANCELLED) {
    return 'El pedido ya está cancelado.';
  }
  if (status === OrderStatus.SHIPPED || status === OrderStatus.DELIVERED) {
    return 'No se puede cancelar un pedido que ya fue enviado o entregado.';
  }
  return `No se puede cancelar un pedido en estado "${status}".`;
}

/** Spanish message when an update status transition is illegal. */
export function invalidOrderStatusTransitionMessage(
  from: OrderStatus,
  to: OrderStatus,
): string {
  if (to === OrderStatus.CANCELLED) {
    return 'Para cancelar el pedido use el endpoint de cancelación.';
  }
  return `No se puede cambiar el estado de "${from}" a "${to}".`;
}
