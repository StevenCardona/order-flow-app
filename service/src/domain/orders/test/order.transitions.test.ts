import {
  canTransitionOrderStatus,
  getOrderCapabilities,
  isOrderCancellable,
} from '@/domain/orders/order.transitions';
import { OrderStatus } from '@/domain/orders/order.constants';

describe('order.transitions', () => {
  it('allows only forward happy-path transitions', () => {
    expect(canTransitionOrderStatus(OrderStatus.PENDING, OrderStatus.PROCESSING)).toBe(true);
    expect(canTransitionOrderStatus(OrderStatus.PROCESSING, OrderStatus.SHIPPED)).toBe(true);
    expect(canTransitionOrderStatus(OrderStatus.SHIPPED, OrderStatus.DELIVERED)).toBe(true);
    expect(canTransitionOrderStatus(OrderStatus.PENDING, OrderStatus.SHIPPED)).toBe(false);
    expect(canTransitionOrderStatus(OrderStatus.PENDING, OrderStatus.CANCELLED)).toBe(false);
    expect(canTransitionOrderStatus(OrderStatus.DELIVERED, OrderStatus.SHIPPED)).toBe(false);
  });

  it('allows cancel only from pending and processing', () => {
    expect(isOrderCancellable(OrderStatus.PENDING)).toBe(true);
    expect(isOrderCancellable(OrderStatus.PROCESSING)).toBe(true);
    expect(isOrderCancellable(OrderStatus.SHIPPED)).toBe(false);
    expect(isOrderCancellable(OrderStatus.DELIVERED)).toBe(false);
    expect(isOrderCancellable(OrderStatus.CANCELLED)).toBe(false);
  });

  it('exposes pending capabilities for full edits', () => {
    const caps = getOrderCapabilities(OrderStatus.PENDING);
    expect(caps.canEditItems).toBe(true);
    expect(caps.canEditShipping).toBe(true);
    expect(caps.canEditClient).toBe(true);
    expect(caps.canCancel).toBe(true);
    expect(caps.allowedNextStatuses).toEqual([OrderStatus.PROCESSING]);
    expect(caps.canUpdate).toBe(true);
  });

  it('freezes items on processing but allows shipping and cancel', () => {
    const caps = getOrderCapabilities(OrderStatus.PROCESSING);
    expect(caps.canEditItems).toBe(false);
    expect(caps.canEditShipping).toBe(true);
    expect(caps.canEditClient).toBe(false);
    expect(caps.canCancel).toBe(true);
    expect(caps.allowedNextStatuses).toEqual([OrderStatus.SHIPPED]);
  });

  it('allows only deliver from shipped', () => {
    const caps = getOrderCapabilities(OrderStatus.SHIPPED);
    expect(caps.canEditItems).toBe(false);
    expect(caps.canEditShipping).toBe(false);
    expect(caps.canCancel).toBe(false);
    expect(caps.allowedNextStatuses).toEqual([OrderStatus.DELIVERED]);
    expect(caps.canUpdate).toBe(true);
  });

  it('freezes delivered and cancelled orders', () => {
    expect(getOrderCapabilities(OrderStatus.DELIVERED).canUpdate).toBe(false);
    expect(getOrderCapabilities(OrderStatus.CANCELLED).canUpdate).toBe(false);
  });
});
