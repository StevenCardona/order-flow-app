import { NotFoundError } from '@/infrastructure/errors';
import {
  createOrderRepositoryMock,
  makeOrderDetail,
} from '@/application/orders/shared/testing/order.test-helpers';
import { GetOrderByIdUseCase } from '@/application/orders/get-order-by-id/get-order-by-id.usecase';

describe('GetOrderByIdUseCase', () => {
  it('returns the order detail when it exists', async () => {
    const order = makeOrderDetail({
      id: 'order-1',
      orderNumber: 'ORD-001',
      clientId: 'client-1',
      status: 'delivered',
      totalPrice: '50.00',
    });
    const repository = createOrderRepositoryMock({
      getById: jest.fn().mockResolvedValue(order),
    });

    const useCase = new GetOrderByIdUseCase(repository);
    const result = await useCase.execute('order-1');

    expect(result).toEqual(order);
    expect(result.items).toHaveLength(1);
    expect(result.items![0].product?.name).toBe('Producto demo');
  });

  it('throws NotFoundError when missing', async () => {
    const useCase = new GetOrderByIdUseCase(
      createOrderRepositoryMock({ getById: jest.fn().mockResolvedValue(null) }),
    );
    await expect(useCase.execute('missing')).rejects.toBeInstanceOf(NotFoundError);
  });
});
