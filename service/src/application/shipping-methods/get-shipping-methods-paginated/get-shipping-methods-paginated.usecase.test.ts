import {
  createShippingMethodRepositoryMock,
  makeShippingMethodWithInclude,
} from '../shared/testing/shipping-method.test-helpers';
import { GetShippingMethodsPaginatedUseCase } from './get-shipping-methods-paginated.usecase';

describe('GetShippingMethodsPaginatedUseCase', () => {
  it('returns a paginated result mapped to response DTOs', async () => {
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
      skip: 5,
      take: 5,
      orderBy: { price: 'asc' },
      where: {
        isActive: true,
        shippingCompany: { contains: 'Servi', mode: 'insensitive' },
      },
    });
    expect(result).toEqual({
      data: [
        expect.objectContaining({
          id: 'ship-1',
          name: 'Servientrega estándar',
          createdByName: 'admin',
        }),
        expect.objectContaining({ id: 'ship-2', name: 'Coordinadora nacional' }),
      ],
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
      skip: 0,
      take: 100,
      orderBy: { shippingCompany: 'asc' },
      where: {
        isActive: false,
        OR: [
          { name: { contains: 'express', mode: 'insensitive' } },
          { description: { contains: 'express', mode: 'insensitive' } },
        ],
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
      skip: 0,
      take: 10,
      orderBy: { isActive: 'desc' },
      where: undefined,
    });
  });
});
