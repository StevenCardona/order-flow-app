import {
  createOrderRepositoryMock,
  makeOrderListRow,
} from '@/application/orders/shared/testing/order.test-helpers';
import { GetOrderListUseCase } from '@/application/orders/get-order-list/get-order-list.usecase';

describe('GetOrderListUseCase', () => {
  it('returns list rows from the repository', async () => {
    const rows = [
      makeOrderListRow({
        id: 'order-1',
        orderNumber: 'ORD-001',
        clientId: 'client-1',
        itemsCount: 3,
      }),
    ];
    const repository = createOrderRepositoryMock({
      getAll: jest.fn().mockResolvedValue(rows),
    });

    const useCase = new GetOrderListUseCase(repository);
    const result = await useCase.execute();

    expect(repository.getAll).toHaveBeenCalledWith(false);
    expect(result).toEqual(rows);
    expect(result[0].itemsCount).toBe(3);
  });

  it('passes activeOnly=true to the repository', async () => {
    const repository = createOrderRepositoryMock({
      getAll: jest.fn().mockResolvedValue([]),
    });

    const useCase = new GetOrderListUseCase(repository);
    await useCase.execute(true);

    expect(repository.getAll).toHaveBeenCalledWith(true);
  });
});
