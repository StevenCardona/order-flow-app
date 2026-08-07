import {
  createOrderRepositoryMock,
  makeOrderListRow,
} from '@/application/orders/shared/testing/order.test-helpers';
import { GetOrdersPaginatedUseCase } from '@/application/orders/get-orders-paginated/get-orders-paginated.usecase';

describe('GetOrdersPaginatedUseCase', () => {
  it('returns a paginated result with abstract sort and criteria', async () => {
    const repository = createOrderRepositoryMock({
      getPaginated: jest.fn().mockResolvedValue({
        data: [
          makeOrderListRow({
            id: 'order-1',
            orderNumber: 'ORD-001',
            clientId: 'client-1',
            itemsCount: 2,
          }),
        ],
        total: 1,
      }),
    });

    const useCase = new GetOrdersPaginatedUseCase(repository);
    const result = await useCase.execute({
      page: 1,
      pageSize: 10,
      orderBy: 'price',
      order: 'desc',
      filters: { status: 'pending' },
      searchTerm: 'Ana',
    });

    expect(repository.getPaginated).toHaveBeenCalledWith({
      offset: 0,
      limit: 10,
      page: 1,
      pageSize: 10,
      sort: { field: 'price', direction: 'desc' },
      criteria: {
        status: 'pending',
        searchTerm: 'Ana',
      },
    });
    expect(result.data[0].orderNumber).toBe('ORD-001');
    expect(result.data[0].itemsCount).toBe(2);
    expect(result.total).toBe(1);
  });

  it('passes shippingMethod as abstract sort field', async () => {
    const repository = createOrderRepositoryMock({
      getPaginated: jest.fn().mockResolvedValue({ data: [], total: 0 }),
    });

    const useCase = new GetOrdersPaginatedUseCase(repository);
    await useCase.execute({
      page: 1,
      pageSize: 10,
      orderBy: 'shippingMethod',
      order: 'asc',
    });

    expect(repository.getPaginated).toHaveBeenCalledWith({
      offset: 0,
      limit: 10,
      page: 1,
      pageSize: 10,
      sort: { field: 'shippingMethod', direction: 'asc' },
      criteria: {},
    });
  });
});
