import type { Order } from '@/domain/orders/order.entity';
import type { OrderItem } from '@/domain/orders/order-item.entity';
import { IOrderRepository } from '@/infrastructure/ports';

type OrderDetailFixture = Partial<Order> & Pick<Order, 'id' | 'orderNumber' | 'clientId'>;
type OrderListFixture = Partial<Order> & Pick<Order, 'id' | 'orderNumber' | 'clientId'>;
type OrderItemFixture = Partial<OrderItem> & Pick<OrderItem, 'id' | 'orderId' | 'productId'>;

export function makeOrderItemDetail(overrides: OrderItemFixture): OrderItem {
  return {
    id: overrides.id,
    orderId: overrides.orderId,
    productId: overrides.productId,
    quantity: overrides.quantity ?? 1,
    unitPrice: overrides.unitPrice ?? '10.00',
    totalPrice: overrides.totalPrice ?? '10.00',
    observations: overrides.observations ?? null,
    variants: overrides.variants ?? null,
    createdBy: overrides.createdBy ?? 'user-1',
    createdAt: overrides.createdAt ?? new Date('2026-01-02T00:00:00.000Z'),
    updatedBy: overrides.updatedBy ?? null,
    updatedAt: overrides.updatedAt ?? null,
    createdByUser: overrides.createdByUser ?? { username: 'admin' },
    updatedByUser: overrides.updatedByUser ?? null,
    product: overrides.product ?? {
      id: overrides.productId,
      name: 'Producto demo',
      sku: 'SKU-1',
      imageUrl: null,
      price: '10.00',
    },
  };
}

export function makeOrderDetail(overrides: OrderDetailFixture): Order {
  return {
    id: overrides.id,
    orderNumber: overrides.orderNumber,
    idempotencyKey: overrides.idempotencyKey ?? `idem-${overrides.id}`,
    clientId: overrides.clientId,
    shippingMethodId: overrides.shippingMethodId ?? null,
    shippingAddress: overrides.shippingAddress ?? 'Calle 1',
    shippingAddressDetails: overrides.shippingAddressDetails ?? null,
    paymentMethod: overrides.paymentMethod ?? 'cash',
    status: overrides.status ?? 'pending',
    subtotal: overrides.subtotal ?? '10.00',
    discountAmount: overrides.discountAmount ?? '0.00',
    taxAmount: overrides.taxAmount ?? '1.90',
    totalPrice: overrides.totalPrice ?? '11.90',
    notes: overrides.notes ?? null,
    createdBy: overrides.createdBy ?? 'user-1',
    createdAt: overrides.createdAt ?? new Date('2026-01-02T00:00:00.000Z'),
    updatedBy: overrides.updatedBy ?? null,
    updatedAt: overrides.updatedAt ?? null,
    createdByUser: overrides.createdByUser ?? { username: 'admin' },
    updatedByUser: overrides.updatedByUser ?? null,
    client: overrides.client ?? { id: overrides.clientId, fullName: 'Cliente demo' },
    shippingMethod: overrides.shippingMethod ?? null,
    items:
      overrides.items ??
      [makeOrderItemDetail({ id: 'item-1', orderId: overrides.id, productId: 'prod-1' })],
  };
}

export function makeOrderListRow(overrides: OrderListFixture): Order {
  return {
    id: overrides.id,
    orderNumber: overrides.orderNumber,
    idempotencyKey: overrides.idempotencyKey ?? `idem-${overrides.id}`,
    clientId: overrides.clientId,
    shippingMethodId: overrides.shippingMethodId ?? null,
    shippingAddress: overrides.shippingAddress ?? 'Calle 1',
    shippingAddressDetails: overrides.shippingAddressDetails ?? null,
    paymentMethod: overrides.paymentMethod ?? 'cash',
    status: overrides.status ?? 'pending',
    subtotal: overrides.subtotal ?? '10.00',
    discountAmount: overrides.discountAmount ?? '0.00',
    taxAmount: overrides.taxAmount ?? '1.90',
    totalPrice: overrides.totalPrice ?? '11.90',
    notes: overrides.notes ?? null,
    createdBy: overrides.createdBy ?? 'user-1',
    createdAt: overrides.createdAt ?? new Date('2026-01-02T00:00:00.000Z'),
    updatedBy: overrides.updatedBy ?? null,
    updatedAt: overrides.updatedAt ?? null,
    createdByUser: overrides.createdByUser ?? { username: 'admin' },
    updatedByUser: overrides.updatedByUser ?? null,
    client: overrides.client ?? { id: overrides.clientId, fullName: 'Cliente demo' },
    shippingMethod: overrides.shippingMethod ?? null,
    itemsCount: overrides.itemsCount ?? 1,
  };
}

export function createOrderRepositoryMock(
  overrides: Partial<jest.Mocked<IOrderRepository>> = {},
): jest.Mocked<IOrderRepository> {
  return {
    create: jest.fn(),
    update: jest.fn(),
    cancel: jest.fn(),
    getById: jest.fn(),
    getByIdempotencyKey: jest.fn(),
    getAll: jest.fn(),
    getPaginated: jest.fn(),
    ...overrides,
  };
}
