import { AppError, NotFoundError } from '@/infrastructure/errors';
import { createClientRepositoryMock } from '@/application/clients/shared/testing/client.test-helpers';
import {
  createProductRepositoryMock,
  makeProductWithInclude,
} from '@/application/products/shared/testing/product.test-helpers';
import {
  createShippingMethodRepositoryMock,
  makeShippingMethodWithInclude,
} from '@/application/shipping-methods/shared/testing/shipping-method.test-helpers';
import {
  createOrderRepositoryMock,
  makeOrderDetail,
  makeOrderItemDetail,
} from '@/application/orders/shared/testing/order.test-helpers';
import { UpdateOrderUseCase } from '@/application/orders/update-order/update-order.usecase';

jest.mock('@/application/orders/shared/order.events', () => ({
  notifyOrderStatusChanged: jest.fn(),
}));

describe('UpdateOrderUseCase', () => {
  it('upserts items and recalculates totals', async () => {
    const existing = makeOrderDetail({
      id: 'order-1',
      orderNumber: 'ORD-001',
      clientId: 'client-1',
      shippingMethodId: 'ship-1',
      items: [
        makeOrderItemDetail({ id: 'item-1', orderId: 'order-1', productId: 'prod-1' }),
        makeOrderItemDetail({ id: 'item-2', orderId: 'order-1', productId: 'prod-2' }),
      ],
    });

    const updated = makeOrderDetail({
      id: 'order-1',
      orderNumber: 'ORD-001',
      clientId: 'client-1',
      status: 'processing',
    });

    const orderRepository = createOrderRepositoryMock({
      getById: jest.fn().mockResolvedValue(existing),
      update: jest.fn().mockResolvedValue(updated),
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
          price: '0.00',
        }),
      ),
    });

    const useCase = new UpdateOrderUseCase(
      orderRepository,
      createClientRepositoryMock(),
      productRepository,
      shippingRepository,
    );

    const result = await useCase.execute('order-1', {
      status: 'processing',
      items: [
        { id: 'item-1', productId: 'prod-1', quantity: 3 },
        { productId: 'prod-1', quantity: 1 },
      ],
      updatedBy: 'user-1',
    });

    expect(orderRepository.update).toHaveBeenCalledWith(
      'order-1',
      expect.objectContaining({
        status: 'processing',
        items: expect.objectContaining({
          deleteIds: ['item-2'],
          update: [expect.objectContaining({ id: 'item-1', quantity: 3 })],
          create: [expect.objectContaining({ productId: 'prod-1', quantity: 1 })],
        }),
      }),
    );
    expect(result.status).toBe('processing');
  });

  it('throws NotFoundError when order is missing', async () => {
    const useCase = new UpdateOrderUseCase(
      createOrderRepositoryMock({ getById: jest.fn().mockResolvedValue(null) }),
      createClientRepositoryMock(),
      createProductRepositoryMock(),
      createShippingMethodRepositoryMock(),
    );

    await expect(
      useCase.execute('missing', { updatedBy: 'user-1' }),
    ).rejects.toBeInstanceOf(NotFoundError);
  });

  it('rejects empty items array', async () => {
    const useCase = new UpdateOrderUseCase(
      createOrderRepositoryMock({
        getById: jest.fn().mockResolvedValue(
          makeOrderDetail({ id: 'order-1', orderNumber: 'ORD-001', clientId: 'client-1' }),
        ),
      }),
      createClientRepositoryMock(),
      createProductRepositoryMock(),
      createShippingMethodRepositoryMock(),
    );

    await expect(
      useCase.execute('order-1', { items: [], updatedBy: 'user-1' }),
    ).rejects.toBeInstanceOf(AppError);
  });

  it('rejects illegal status jump', async () => {
    const useCase = new UpdateOrderUseCase(
      createOrderRepositoryMock({
        getById: jest.fn().mockResolvedValue(
          makeOrderDetail({
            id: 'order-1',
            orderNumber: 'ORD-001',
            clientId: 'client-1',
            status: 'pending',
          }),
        ),
      }),
      createClientRepositoryMock(),
      createProductRepositoryMock(),
      createShippingMethodRepositoryMock(),
    );

    await expect(
      useCase.execute('order-1', { status: 'shipped', updatedBy: 'user-1' }),
    ).rejects.toBeInstanceOf(AppError);
  });

  it('rejects cancelling via update', async () => {
    const useCase = new UpdateOrderUseCase(
      createOrderRepositoryMock({
        getById: jest.fn().mockResolvedValue(
          makeOrderDetail({
            id: 'order-1',
            orderNumber: 'ORD-001',
            clientId: 'client-1',
            status: 'pending',
          }),
        ),
      }),
      createClientRepositoryMock(),
      createProductRepositoryMock(),
      createShippingMethodRepositoryMock(),
    );

    await expect(
      useCase.execute('order-1', { status: 'cancelled', updatedBy: 'user-1' }),
    ).rejects.toBeInstanceOf(AppError);
  });

  it('rejects updates on cancelled orders', async () => {
    const useCase = new UpdateOrderUseCase(
      createOrderRepositoryMock({
        getById: jest.fn().mockResolvedValue(
          makeOrderDetail({
            id: 'order-1',
            orderNumber: 'ORD-001',
            clientId: 'client-1',
            status: 'cancelled',
          }),
        ),
      }),
      createClientRepositoryMock(),
      createProductRepositoryMock(),
      createShippingMethodRepositoryMock(),
    );

    await expect(
      useCase.execute('order-1', { notes: 'hola', updatedBy: 'user-1' }),
    ).rejects.toBeInstanceOf(AppError);
  });

  it('rejects item changes when the order is processing', async () => {
    const useCase = new UpdateOrderUseCase(
      createOrderRepositoryMock({
        getById: jest.fn().mockResolvedValue(
          makeOrderDetail({
            id: 'order-1',
            orderNumber: 'ORD-001',
            clientId: 'client-1',
            status: 'processing',
          }),
        ),
      }),
      createClientRepositoryMock(),
      createProductRepositoryMock(),
      createShippingMethodRepositoryMock(),
    );

    await expect(
      useCase.execute('order-1', {
        items: [{ productId: 'prod-1', quantity: 1 }],
        updatedBy: 'user-1',
      }),
    ).rejects.toBeInstanceOf(AppError);
  });

  it('rejects shipping changes when the order is shipped', async () => {
    const useCase = new UpdateOrderUseCase(
      createOrderRepositoryMock({
        getById: jest.fn().mockResolvedValue(
          makeOrderDetail({
            id: 'order-1',
            orderNumber: 'ORD-001',
            clientId: 'client-1',
            status: 'shipped',
          }),
        ),
      }),
      createClientRepositoryMock(),
      createProductRepositoryMock(),
      createShippingMethodRepositoryMock(),
    );

    await expect(
      useCase.execute('order-1', {
        shippingAddress: 'Nueva dirección',
        updatedBy: 'user-1',
      }),
    ).rejects.toBeInstanceOf(AppError);
  });

  it('rejects any update on delivered orders', async () => {
    const useCase = new UpdateOrderUseCase(
      createOrderRepositoryMock({
        getById: jest.fn().mockResolvedValue(
          makeOrderDetail({
            id: 'order-1',
            orderNumber: 'ORD-001',
            clientId: 'client-1',
            status: 'delivered',
          }),
        ),
      }),
      createClientRepositoryMock(),
      createProductRepositoryMock(),
      createShippingMethodRepositoryMock(),
    );

    await expect(
      useCase.execute('order-1', { notes: 'hola', updatedBy: 'user-1' }),
    ).rejects.toBeInstanceOf(AppError);
  });

  it('allows shipping updates while processing', async () => {
    const existing = makeOrderDetail({
      id: 'order-1',
      orderNumber: 'ORD-001',
      clientId: 'client-1',
      shippingMethodId: 'ship-1',
      status: 'processing',
    });
    const updated = makeOrderDetail({
      id: 'order-1',
      orderNumber: 'ORD-001',
      clientId: 'client-1',
      shippingAddress: 'Calle 99',
      status: 'processing',
    });
    const orderRepository = createOrderRepositoryMock({
      getById: jest.fn().mockResolvedValue(existing),
      update: jest.fn().mockResolvedValue(updated),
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

    const useCase = new UpdateOrderUseCase(
      orderRepository,
      createClientRepositoryMock(),
      createProductRepositoryMock(),
      shippingRepository,
    );

    await useCase.execute('order-1', {
      shippingAddress: 'Calle 99',
      updatedBy: 'user-1',
    });

    expect(orderRepository.update).toHaveBeenCalledWith(
      'order-1',
      expect.objectContaining({ shippingAddress: 'Calle 99' }),
    );
  });

  it('allows shipped orders to move to delivered', async () => {
    const existing = makeOrderDetail({
      id: 'order-1',
      orderNumber: 'ORD-001',
      clientId: 'client-1',
      status: 'shipped',
    });
    const updated = makeOrderDetail({
      id: 'order-1',
      orderNumber: 'ORD-001',
      clientId: 'client-1',
      status: 'delivered',
    });
    const orderRepository = createOrderRepositoryMock({
      getById: jest.fn().mockResolvedValue(existing),
      update: jest.fn().mockResolvedValue(updated),
    });

    const useCase = new UpdateOrderUseCase(
      orderRepository,
      createClientRepositoryMock(),
      createProductRepositoryMock(),
      createShippingMethodRepositoryMock(),
    );

    const result = await useCase.execute('order-1', {
      status: 'delivered',
      updatedBy: 'user-1',
    });

    expect(result.status).toBe('delivered');
  });

  it('rejects quantities that exceed product stock', async () => {
    const useCase = new UpdateOrderUseCase(
      createOrderRepositoryMock({
        getById: jest.fn().mockResolvedValue(
          makeOrderDetail({
            id: 'order-1',
            orderNumber: 'ORD-001',
            clientId: 'client-1',
            status: 'pending',
          }),
        ),
      }),
      createClientRepositoryMock(),
      createProductRepositoryMock({
        getById: jest.fn().mockResolvedValue(
          makeProductWithInclude({
            id: 'prod-1',
            name: 'Agua',
            sku: 'SKU-1',
            categoryId: 'cat-1',
            stock: 2,
          }),
        ),
      }),
      createShippingMethodRepositoryMock(),
    );

    await expect(
      useCase.execute('order-1', {
        items: [{ productId: 'prod-1', quantity: 5 }],
        updatedBy: 'user-1',
      }),
    ).rejects.toBeInstanceOf(AppError);
  });
});
