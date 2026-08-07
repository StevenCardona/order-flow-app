import {
  createShippingMethodRepositoryMock,
  makeShippingMethodWithInclude,
} from '@/application/shipping-methods/shared/testing/shipping-method.test-helpers';
import { GetShippingMethodsPaginatedUseCase } from '@/application/shipping-methods/get-shipping-methods-paginated/get-shipping-methods-paginated.usecase';

describe('GetShippingMethodsPaginatedUseCase', () => {
  it('returns a paginated result with shipping method includes', async () => {
    const shippingMethods = [
      makeShippingMethodWithInclude({
        id: 'ship-1',
        name: 'Servientrega estándar',
        shippingCompany: 'Servientrega',
        createdByUser: { username: 'admin' },
      }),
      makeShippingMethodWithInclude({
        id: 'ship-2',
        name: 'Coordinadora nacional',
        shippingCompany: 'Coordinadora',
      }),
    ];

    const repository = createShippingMethodRepositoryMock({
      getPaginated: jest.fn().mockResolvedValue({ data: shippingMethods, total: 12 }),
    });

    const useCase = new GetShippingMethodsPaginatedUseCase(repository);
    const result = await useCase.execute({
      page: 2,
      pageSize: 5,
      order: 'asc',
      orderBy: 'price',
      filters: { isActive: true, shippingCompany: 'Servi' },
    });

    expect(repository.getPaginated).toHaveBeenCalledWith({
      offset: 5,
      limit: 5,
      page: 2,
      pageSize: 5,
      sort: { field: 'price', direction: 'asc' },
      criteria: { isActive: true, shippingCompany: 'Servi' },
    });
    expect(result).toEqual({
      data: shippingMethods,
      total: 12,
      page: 2,
      pageSize: 5,
      totalPages: 3,
    });
  });

  it('applies defaults, filters, searchTerm and clamps pageSize', async () => {
    const repository = createShippingMethodRepositoryMock({
      getPaginated: jest.fn().mockResolvedValue({ data: [], total: 0 }),
    });

    const useCase = new GetShippingMethodsPaginatedUseCase(repository);
    await useCase.execute({
      page: 0,
      pageSize: 500,
      orderBy: 'unknownField',
      searchTerm: '  express  ',
      filters: { isActive: false },
    });

    expect(repository.getPaginated).toHaveBeenCalledWith({
      offset: 0,
      limit: 100,
      page: 1,
      pageSize: 100,
      sort: { field: 'shippingCompany', direction: 'asc' },
      criteria: {
        isActive: false,
        searchTerm: '  express  ',
      },
    });
  });

  it('orders by isActive when requested', async () => {
    const repository = createShippingMethodRepositoryMock({
      getPaginated: jest.fn().mockResolvedValue({ data: [], total: 0 }),
    });

    const useCase = new GetShippingMethodsPaginatedUseCase(repository);
    await useCase.execute({
      page: 1,
      pageSize: 10,
      order: 'desc',
      orderBy: 'isActive',
    });

    expect(repository.getPaginated).toHaveBeenCalledWith({
      offset: 0,
      limit: 10,
      page: 1,
      pageSize: 10,
      sort: { field: 'isActive', direction: 'desc' },
      criteria: {},
    });
  });
});
