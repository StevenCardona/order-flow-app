import {
  ClientWithInclude,
  ClientWithOrdersInclude,
} from '@/persistence/repositories/clients/client/client.include';
import type {
  OrderItemWithAudit,
  OrderWithItemsInclude,
} from '@/persistence/repositories/orders/order/order.include';
import { IClientRepository } from '@/persistence/types/interfaces/clients/iclient.repository';

type ClientFixture = Partial<ClientWithInclude> & Pick<ClientWithInclude, 'id' | 'fullName'>;

function makeDecimal(value: string): OrderWithItemsInclude['subtotal'] {
  return { toString: () => value } as OrderWithItemsInclude['subtotal'];
}

export function makeClientWithInclude(overrides: ClientFixture): ClientWithInclude {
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

type OrderFixture = Partial<OrderWithItemsInclude> &
  Pick<OrderWithItemsInclude, 'id' | 'orderNumber' | 'clientId'>;

type OrderItemFixture = Partial<OrderItemWithAudit> &
  Pick<OrderItemWithAudit, 'id' | 'orderId' | 'productId'>;

export function makeOrderItem(overrides: OrderItemFixture): OrderItemWithAudit {
  return {
    id: overrides.id,
    orderId: overrides.orderId,
    productId: overrides.productId,
    quantity: overrides.quantity ?? 1,
    unitPrice: overrides.unitPrice ?? makeDecimal('10.00'),
    totalPrice: overrides.totalPrice ?? makeDecimal('10.00'),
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
      price: makeDecimal('10.00'),
    },
  };
}

export function makeOrder(overrides: OrderFixture): OrderWithItemsInclude {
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
    subtotal: overrides.subtotal ?? makeDecimal('10.00'),
    discountAmount: overrides.discountAmount ?? makeDecimal('0.00'),
    taxAmount: overrides.taxAmount ?? makeDecimal('0.00'),
    totalPrice: overrides.totalPrice ?? makeDecimal('10.00'),
    notes: overrides.notes ?? null,
    createdBy: overrides.createdBy ?? 'user-1',
    createdAt: overrides.createdAt ?? new Date('2026-01-02T00:00:00.000Z'),
    updatedBy: overrides.updatedBy ?? null,
    updatedAt: overrides.updatedAt ?? null,
    createdByUser: overrides.createdByUser ?? { username: 'admin' },
    updatedByUser: overrides.updatedByUser ?? null,
    client: overrides.client ?? { id: overrides.clientId, fullName: 'Cliente demo' },
    shippingMethod: overrides.shippingMethod ?? null,
    items: overrides.items ?? [
      makeOrderItem({ id: 'item-1', orderId: overrides.id, productId: 'prod-1' }),
    ],
  };
}

export function makeClientWithOrders(
  overrides: ClientFixture & { orders?: OrderWithItemsInclude[] },
): ClientWithOrdersInclude {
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
