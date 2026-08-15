import { OrderStatus } from './order.constants';

/** Statuses from which an order may be cancelled via the cancel endpoint. */
export const CANCELLABLE_STATUSES = new Set<OrderStatus>([
  OrderStatus.PENDING,
  OrderStatus.PROCESSING,
]);

/** Field-level edit flags derived from the current order status. */
export interface OrderCapabilities {
  canUpdate: boolean;
  canCancel: boolean;
  canEditItems: boolean;
  canEditShipping: boolean;
  canEditClient: boolean;
  canEditPayment: boolean;
  canEditNotes: boolean;
  allowedNextStatuses: readonly OrderStatus[];
}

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

/** Capabilities for GET detail and update guards. */
export function getOrderCapabilities(status: OrderStatus): OrderCapabilities {
  const allowedNextStatuses = ALLOWED_TRANSITIONS[status];
  const canCancel = isOrderCancellable(status);
  const canEditItems = status === OrderStatus.PENDING;
  const canEditShipping =
    status === OrderStatus.PENDING || status === OrderStatus.PROCESSING;
  const canEditClient = status === OrderStatus.PENDING;
  const canEditPayment =
    status === OrderStatus.PENDING || status === OrderStatus.PROCESSING;
  const canEditNotes =
    status === OrderStatus.PENDING || status === OrderStatus.PROCESSING;
  const canUpdate =
    canEditItems ||
    canEditShipping ||
    canEditClient ||
    canEditPayment ||
    canEditNotes ||
    allowedNextStatuses.length > 0;

  return {
    canUpdate,
    canCancel,
    canEditItems,
    canEditShipping,
    canEditClient,
    canEditPayment,
    canEditNotes,
    allowedNextStatuses,
  };
}

export function orderNotUpdatableMessage(status: OrderStatus): string {
  if (status === OrderStatus.CANCELLED) {
    return 'No se puede modificar un pedido cancelado.';
  }
  if (status === OrderStatus.DELIVERED) {
    return 'No se puede modificar un pedido entregado.';
  }
  return `No se puede modificar un pedido en estado "${status}".`;
}

export function orderFieldNotEditableMessage(
  field: 'items' | 'shipping' | 'client' | 'payment' | 'notes',
): string {
  const labels = {
    items: 'los productos',
    shipping: 'el envío',
    client: 'el cliente',
    payment: 'el método de pago',
    notes: 'las notas',
  } as const;
  return `No se pueden modificar ${labels[field]} del pedido en este estado.`;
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
