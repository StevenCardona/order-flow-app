import {
  createOrderRepositoryMock,
  makeOrderListRow,
} from '../shared/testing/order.test-helpers';
import { GetOrdersPaginatedUseCase } from './get-orders-paginated.usecase';

describe('GetOrdersPaginatedUseCase', () => {
  it('returns a paginated result and maps orderBy price to totalPrice', async () => {
    const repository = createOrderRepositoryMock({
      getPaginated: jest.fn().mockResolvedValue({
        data: [
          makeOrderListRow({
            id: 'order-1',
            orderNumber: 'ORD-001',
            clientId: 'client-1',
            _count: { items: 2 },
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

    expect(repository.getPaginated).toHaveBeenCalledWith(
      expect.objectContaining({
        orderBy: { totalPrice: 'desc' },
        where: expect.objectContaining({
          status: 'pending',
          OR: expect.any(Array),
        }),
      }),
    );
    expect(result.data[0].orderNumber).toBe('ORD-001');
    expect(result.data[0].itemsCount).toBe(2);
    expect(result.total).toBe(1);
  });

  it('maps shippingMethod orderBy to nested name sort', async () => {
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

    expect(repository.getPaginated).toHaveBeenCalledWith(
      expect.objectContaining({
        orderBy: { shippingMethod: { name: 'asc' } },
      }),
    );
  });
});
