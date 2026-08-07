import {
  canTransitionOrderStatus,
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
});
