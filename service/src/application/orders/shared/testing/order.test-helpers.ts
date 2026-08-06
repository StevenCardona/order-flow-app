import {
  OrderListInclude,
  OrderWithItemsInclude,
} from '@/persistence/repositories/orders/order/order.include';
import { IOrderRepository } from '@/persistence/types/interfaces/orders/iorder.repository';

function makeDecimal(value: string): OrderWithItemsInclude['subtotal'] {
  return { toString: () => value } as OrderWithItemsInclude['subtotal'];
}

type OrderDetailFixture = Partial<OrderWithItemsInclude> &
  Pick<OrderWithItemsInclude, 'id' | 'orderNumber' | 'clientId'>;

type OrderListFixture = Partial<OrderListInclude> &
  Pick<OrderListInclude, 'id' | 'orderNumber' | 'clientId'>;

type OrderItemFixture = Partial<OrderWithItemsInclude['items'][number]> &
  Pick<OrderWithItemsInclude['items'][number], 'id' | 'orderId' | 'productId'>;

export function makeOrderItemDetail(
  overrides: OrderItemFixture,
): OrderWithItemsInclude['items'][number] {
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

export function makeOrderDetail(overrides: OrderDetailFixture): OrderWithItemsInclude {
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
    taxAmount: overrides.taxAmount ?? makeDecimal('1.90'),
    totalPrice: overrides.totalPrice ?? makeDecimal('11.90'),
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
      makeOrderItemDetail({ id: 'item-1', orderId: overrides.id, productId: 'prod-1' }),
    ],
  };
}

export function makeOrderListRow(overrides: OrderListFixture): OrderListInclude {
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
    taxAmount: overrides.taxAmount ?? makeDecimal('1.90'),
    totalPrice: overrides.totalPrice ?? makeDecimal('11.90'),
    notes: overrides.notes ?? null,
    createdBy: overrides.createdBy ?? 'user-1',
    createdAt: overrides.createdAt ?? new Date('2026-01-02T00:00:00.000Z'),
    updatedBy: overrides.updatedBy ?? null,
    updatedAt: overrides.updatedAt ?? null,
    createdByUser: overrides.createdByUser ?? { username: 'admin' },
    updatedByUser: overrides.updatedByUser ?? null,
    client: overrides.client ?? { id: overrides.clientId, fullName: 'Cliente demo' },
    shippingMethod: overrides.shippingMethod ?? null,
    _count: overrides._count ?? { items: 1 },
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
