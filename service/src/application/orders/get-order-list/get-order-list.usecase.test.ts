import {
  createOrderRepositoryMock,
  makeOrderListRow,
} from '../shared/testing/order.test-helpers';
import { GetOrderListUseCase } from './get-order-list.usecase';

describe('GetOrderListUseCase', () => {
  it('returns mapped list rows with itemsCount', async () => {
    const repository = createOrderRepositoryMock({
      getAll: jest.fn().mockResolvedValue([
        makeOrderListRow({
          id: 'order-1',
          orderNumber: 'ORD-001',
          clientId: 'client-1',
          _count: { items: 3 },
        }),
      ]),
    });

    const useCase = new GetOrderListUseCase(repository);
    const result = await useCase.execute();

    expect(repository.getAll).toHaveBeenCalledWith(false);
    expect(result).toHaveLength(1);
    expect(result[0].itemsCount).toBe(3);
    expect(result[0].moneyToCollect).toBe('11.90');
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
