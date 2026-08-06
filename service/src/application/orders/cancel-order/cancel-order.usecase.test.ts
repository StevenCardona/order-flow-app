import { AppError, NotFoundError } from '@/infrastructure/errors/app-errors';
import {
  createOrderRepositoryMock,
  makeOrderDetail,
} from '../shared/testing/order.test-helpers';
import { CancelOrderUseCase } from './cancel-order.usecase';

jest.mock('../shared/order.events', () => ({
  notifyOrderStatusChanged: jest.fn(),
}));

describe('CancelOrderUseCase', () => {
  it('cancels an order with the given reason', async () => {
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
      reason: 'Cliente canceló',
      updatedBy: 'user-1',
    });
    expect(result.status).toBe('cancelled');
    expect(result.moneyToCollect).toBe('0.00');
    expect(result.moneyCollected).toBe('0.00');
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
});
