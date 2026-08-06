import type { OrderStatus } from '@/persistence/types/constants/order-status';
import type { OrderSocketPayload } from '../payload/order.payload';
import { SOCKET_EVENTS, SOCKET_ROOMS } from '../settings/socket.settings';
import { getSocketServer } from './get-io';

const ORDER_STATUS_EVENTS: Record<OrderStatus, string> = {
  pending: SOCKET_EVENTS.orders.pending,
  processing: SOCKET_EVENTS.orders.processing,
  shipped: SOCKET_EVENTS.orders.shipped,
  delivered: SOCKET_EVENTS.orders.delivered,
  cancelled: SOCKET_EVENTS.orders.cancelled,
};

function emitToOrdersPanel(event: string, payload: OrderSocketPayload): void {
  getSocketServer().to(SOCKET_ROOMS.orders).emit(event, payload);
}

export function emitOrderCreated(payload: OrderSocketPayload): void {
  emitToOrdersPanel(SOCKET_EVENTS.orders.pending, payload);
}

export function emitOrderStatusChanged(payload: OrderSocketPayload): void {
  const event = ORDER_STATUS_EVENTS[payload.status];
  emitToOrdersPanel(event, payload);
}
