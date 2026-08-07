import { AppError, NotFoundError } from '@/infrastructure/errors';
import {
  createOrderRepositoryMock,
  makeOrderDetail,
} from '@/application/orders/shared/testing/order.test-helpers';
import { CancelOrderUseCase } from '@/application/orders/cancel-order/cancel-order.usecase';

jest.mock('@/application/orders/shared/order.events', () => ({
  notifyOrderStatusChanged: jest.fn(),
}));

describe('CancelOrderUseCase', () => {
  it('cancels an order and maps reason to notes', async () => {
    const existing = makeOrderDetail({
      id: 'order-1',
      orderNumber: 'ORD-001',
      clientId: 'client-1',
      status: 'pending',
    });
    const cancelled = makeOrderDetail({
      id: 'order-1',
      orderNumber: 'ORD-001',
      clientId: 'client-1',
      status: 'cancelled',
      notes: 'Cliente canceló',
    });

    const repository = createOrderRepositoryMock({
      getById: jest.fn().mockResolvedValue(existing),
      cancel: jest.fn().mockResolvedValue(cancelled),
    });

    const useCase = new CancelOrderUseCase(repository);
    const result = await useCase.execute('order-1', {
      reason: 'Cliente canceló',
      updatedBy: 'user-1',
    });

    expect(repository.cancel).toHaveBeenCalledWith('order-1', {
      notes: 'Cliente canceló',
      updatedBy: 'user-1',
    });
    expect(result.status).toBe('cancelled');
    expect(result.notes).toContain('Cliente canceló');
  });

  it('cancels from processing', async () => {
    const existing = makeOrderDetail({
      id: 'order-1',
      orderNumber: 'ORD-001',
      clientId: 'client-1',
      status: 'processing',
    });
    const cancelled = makeOrderDetail({
      id: 'order-1',
      orderNumber: 'ORD-001',
      clientId: 'client-1',
      status: 'cancelled',
      notes: 'Sin stock',
    });

    const repository = createOrderRepositoryMock({
      getById: jest.fn().mockResolvedValue(existing),
      cancel: jest.fn().mockResolvedValue(cancelled),
    });

    const useCase = new CancelOrderUseCase(repository);
    await useCase.execute('order-1', { reason: 'Sin stock', updatedBy: 'user-1' });

    expect(repository.cancel).toHaveBeenCalledWith('order-1', {
      notes: 'Sin stock',
      updatedBy: 'user-1',
    });
  });

  it('requires a reason', async () => {
    const useCase = new CancelOrderUseCase(createOrderRepositoryMock());
    await expect(
      useCase.execute('order-1', { reason: '  ', updatedBy: 'user-1' }),
    ).rejects.toBeInstanceOf(AppError);
  });

  it('throws NotFoundError when missing', async () => {
    const useCase = new CancelOrderUseCase(
      createOrderRepositoryMock({ getById: jest.fn().mockResolvedValue(null) }),
    );
    await expect(
      useCase.execute('missing', { reason: 'x', updatedBy: 'user-1' }),
    ).rejects.toBeInstanceOf(NotFoundError);
  });

  it('rejects cancel when shipped', async () => {
    const useCase = new CancelOrderUseCase(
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
    );

    await expect(
      useCase.execute('order-1', { reason: 'Ya no quiero', updatedBy: 'user-1' }),
    ).rejects.toBeInstanceOf(AppError);
  });

  it('rejects cancel when delivered', async () => {
    const useCase = new CancelOrderUseCase(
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
    );

    await expect(
      useCase.execute('order-1', { reason: 'Ya no quiero', updatedBy: 'user-1' }),
    ).rejects.toBeInstanceOf(AppError);
  });

  it('rejects cancel when already cancelled', async () => {
    const useCase = new CancelOrderUseCase(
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
    );

    await expect(
      useCase.execute('order-1', { reason: 'Otra vez', updatedBy: 'user-1' }),
    ).rejects.toBeInstanceOf(AppError);
  });
});
