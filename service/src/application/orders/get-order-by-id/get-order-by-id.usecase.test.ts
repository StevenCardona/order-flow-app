import { NotFoundError } from '@/infrastructure/errors/app-errors';
import {
  createOrderRepositoryMock,
  makeOrderDetail,
} from '../shared/testing/order.test-helpers';
import { GetOrderByIdUseCase } from './get-order-by-id.usecase';

describe('GetOrderByIdUseCase', () => {
  it('returns the mapped order detail', async () => {
    const order = makeOrderDetail({
      id: 'order-1',
      orderNumber: 'ORD-001',
      clientId: 'client-1',
      status: 'delivered',
      totalPrice: { toString: () => '50.00' } as never,
    });
    const repository = createOrderRepositoryMock({
      getById: jest.fn().mockResolvedValue(order),
    });

    const useCase = new GetOrderByIdUseCase(repository);
    const result = await useCase.execute('order-1');

    expect(result.orderNumber).toBe('ORD-001');
    expect(result.items).toHaveLength(1);
    expect(result.items[0].product.name).toBe('Producto demo');
    expect(result.moneyCollected).toBe('50.00');
    expect(result.moneyToCollect).toBe('0.00');
  });

  it('throws NotFoundError when missing', async () => {
    const useCase = new GetOrderByIdUseCase(
      createOrderRepositoryMock({ getById: jest.fn().mockResolvedValue(null) }),
    );
    await expect(useCase.execute('missing')).rejects.toBeInstanceOf(NotFoundError);
  });
});
