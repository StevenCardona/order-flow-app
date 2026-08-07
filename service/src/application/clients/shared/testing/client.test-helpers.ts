import type { Client } from '@/domain/clients/client.entity';
import type { Order } from '@/domain/orders/order.entity';
import type { OrderItem } from '@/domain/orders/order-item.entity';
import { IClientRepository } from '@/infrastructure/ports';

type ClientFixture = Partial<Client> & Pick<Client, 'id' | 'fullName'>;

export function makeClientWithInclude(overrides: ClientFixture): Client {
  return {
    id: overrides.id,
    fullName: overrides.fullName,
    document: overrides.document ?? null,
    cellphone: overrides.cellphone ?? null,
    gender: overrides.gender ?? null,
    email: overrides.email ?? null,
    city: overrides.city ?? null,
    howMeetUs: overrides.howMeetUs ?? null,
    isActive: overrides.isActive ?? true,
    canRemarketing: overrides.canRemarketing ?? true,
    createdBy: overrides.createdBy ?? 'user-1',
    createdAt: overrides.createdAt ?? new Date('2026-01-01T00:00:00.000Z'),
    updatedBy: overrides.updatedBy ?? null,
    updatedAt: overrides.updatedAt ?? null,
    createdByUser: overrides.createdByUser ?? { username: 'admin' },
    updatedByUser: overrides.updatedByUser ?? null,
  };
}

type OrderItemFixture = Partial<OrderItem> & Pick<OrderItem, 'id' | 'orderId' | 'productId'>;

export function makeOrderItem(overrides: OrderItemFixture): OrderItem {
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

type OrderFixture = Partial<Order> & Pick<Order, 'id' | 'orderNumber' | 'clientId'>;

export function makeOrder(overrides: OrderFixture): Order {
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
    taxAmount: overrides.taxAmount ?? '0.00',
    totalPrice: overrides.totalPrice ?? '10.00',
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
      [makeOrderItem({ id: 'item-1', orderId: overrides.id, productId: 'prod-1' })],
  };
}

export function makeClientWithOrders(overrides: ClientFixture & { orders?: Order[] }): Client {
  const base = makeClientWithInclude(overrides);
  return {
    ...base,
    orders:
      overrides.orders ??
      [
        makeOrder({
          id: 'order-1',
          orderNumber: 'ORD-001',
          clientId: base.id,
        }),
      ],
  };
}

export function createClientRepositoryMock(
  overrides: Partial<jest.Mocked<IClientRepository>> = {},
): jest.Mocked<IClientRepository> {
  return {
    create: jest.fn(),
    update: jest.fn(),
    getById: jest.fn(),
    getByIdWithOrders: jest.fn(),
    getByDocument: jest.fn(),
    getAll: jest.fn(),
    getPaginated: jest.fn(),
    ...overrides,
  };
}
