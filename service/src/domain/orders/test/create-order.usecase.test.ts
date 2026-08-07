import { AppError } from '@/infrastructure/errors';
import { createClientRepositoryMock } from '@/application/clients/shared/testing/client.test-helpers';
import { createProductRepositoryMock, makeProductWithInclude } from '@/application/products/shared/testing/product.test-helpers';
import {
  createShippingMethodRepositoryMock,
  makeShippingMethodWithInclude,
} from '@/application/shipping-methods/shared/testing/shipping-method.test-helpers';
import {
  createOrderRepositoryMock,
  makeOrderDetail,
} from '@/application/orders/shared/testing/order.test-helpers';
import { CreateOrderUseCase } from '@/application/orders/create-order/create-order.usecase';

jest.mock('@/application/orders/shared/order.events', () => ({
  notifyOrderCreated: jest.fn(),
}));

jest.mock('@/application/orders/shared/generate-order-number', () => ({
  generateOrderNumber: () => 'ORD-2026-TEST0001',
}));

describe('CreateOrderUseCase', () => {
  it('creates an order with snapshotted product prices and chart totals', async () => {
    const created = makeOrderDetail({
      id: 'order-1',
      orderNumber: 'ORD-2026-TEST0001',
      clientId: 'client-1',
      subtotal: '20.00',
      discountAmount: '0.00',
      taxAmount: '3.80',
      totalPrice: '28.80',
    });

    const orderRepository = createOrderRepositoryMock({
      getByIdempotencyKey: jest.fn().mockResolvedValue(null),
      create: jest.fn().mockResolvedValue(created),
    });
    const clientRepository = createClientRepositoryMock({
      getById: jest.fn().mockResolvedValue({ id: 'client-1' }),
    });
    const productRepository = createProductRepositoryMock({
      getById: jest.fn().mockResolvedValue(
        makeProductWithInclude({
          id: 'prod-1',
          name: 'Agua',
          sku: 'SKU-1',
          categoryId: 'cat-1',
          price: '10.00',
        }),
      ),
    });
    const shippingRepository = createShippingMethodRepositoryMock({
      getById: jest.fn().mockResolvedValue(
        makeShippingMethodWithInclude({
          id: 'ship-1',
          name: 'Envío',
          price: '5.00',
        }),
      ),
    });

    const useCase = new CreateOrderUseCase(
      orderRepository,
      clientRepository,
      productRepository,
      shippingRepository,
    );

    const result = await useCase.execute({
      idempotencyKey: 'key-1',
      clientId: 'client-1',
      shippingMethodId: 'ship-1',
      shippingAddress: 'Calle 10',
      paymentMethod: 'cash',
      items: [{ productId: 'prod-1', quantity: 2 }],
      createdBy: 'user-1',
    });

    expect(orderRepository.create).toHaveBeenCalledWith(
      expect.objectContaining({
        orderNumber: 'ORD-2026-TEST0001',
        idempotencyKey: 'key-1',
        totals: expect.objectContaining({
          subtotal: 20,
          discountAmount: 0,
          taxAmount: 3.8,
          totalPrice: 28.8,
        }),
        items: [
          expect.objectContaining({
            productId: 'prod-1',
            quantity: 2,
            unitPrice: 10,
            totalPrice: 20,
          }),
        ],
      }),
    );
    expect(result.orderNumber).toBe('ORD-2026-TEST0001');
    expect(result.totalPrice).toBe('28.80');
  });

  it('returns existing order when idempotency key matches', async () => {
    const existing = makeOrderDetail({
      id: 'order-1',
      orderNumber: 'ORD-EXISTING',
      clientId: 'client-1',
    });
    const orderRepository = createOrderRepositoryMock({
      getByIdempotencyKey: jest.fn().mockResolvedValue(existing),
    });

    const useCase = new CreateOrderUseCase(
      orderRepository,
      createClientRepositoryMock(),
      createProductRepositoryMock(),
      createShippingMethodRepositoryMock(),
    );

    const result = await useCase.execute({
      idempotencyKey: 'key-1',
      clientId: 'client-1',
      shippingAddress: 'Calle 10',
      paymentMethod: 'cash',
      items: [{ productId: 'prod-1', quantity: 1 }],
      createdBy: 'user-1',
    });

    expect(orderRepository.create).not.toHaveBeenCalled();
    expect(result.orderNumber).toBe('ORD-EXISTING');
  });

  it('rejects empty items', async () => {
    const useCase = new CreateOrderUseCase(
      createOrderRepositoryMock({
        getByIdempotencyKey: jest.fn().mockResolvedValue(null),
      }),
      createClientRepositoryMock(),
      createProductRepositoryMock(),
      createShippingMethodRepositoryMock(),
    );

    await expect(
      useCase.execute({
        idempotencyKey: 'key-1',
        clientId: 'client-1',
        shippingAddress: 'Calle 10',
        paymentMethod: 'cash',
        items: [],
        createdBy: 'user-1',
      }),
    ).rejects.toBeInstanceOf(AppError);
  });
});
