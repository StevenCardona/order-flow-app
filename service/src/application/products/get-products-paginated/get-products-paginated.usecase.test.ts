import {
  createProductRepositoryMock,
  makeProductWithInclude,
} from '../shared/testing/product.test-helpers';
import { GetProductsPaginatedUseCase } from './get-products-paginated.usecase';

describe('GetProductsPaginatedUseCase', () => {
  it('returns a paginated result mapped to response DTOs', async () => {
    const products = [
      makeProductWithInclude({
        id: 'prod-1',
        categoryId: 'cat-1',
        name: 'Café',
        sku: 'SKU-001',
        createdByUser: { username: 'admin' },
      }),
      makeProductWithInclude({
        id: 'prod-2',
        categoryId: 'cat-1',
        name: 'Té',
        sku: 'SKU-002',
      }),
    ];

    const repository = createProductRepositoryMock({
      getPaginated: jest.fn().mockResolvedValue({ data: products, total: 12 }),
    });

    const useCase = new GetProductsPaginatedUseCase(repository);
    const result = await useCase.execute({
      page: 2,
      pageSize: 5,
      order: 'asc',
      orderBy: 'name',
      filters: { isActive: true, categoryId: 'cat-1' },
    });

    expect(repository.getPaginated).toHaveBeenCalledWith({
      skip: 5,
      take: 5,
      orderBy: { name: 'asc' },
      where: { isActive: true, categoryId: 'cat-1' },
    });
    expect(result).toEqual({
      data: [
        expect.objectContaining({ id: 'prod-1', name: 'Café', createdByName: 'admin' }),
        expect.objectContaining({ id: 'prod-2', name: 'Té' }),
      ],
      total: 12,
      page: 2,
      pageSize: 5,
      totalPages: 3,
    });
  });

  it('orders by category name when orderBy is category', async () => {
    const repository = createProductRepositoryMock({
      getPaginated: jest.fn().mockResolvedValue({ data: [], total: 0 }),
    });

    const useCase = new GetProductsPaginatedUseCase(repository);
    await useCase.execute({
      page: 1,
      pageSize: 10,
      order: 'desc',
      orderBy: 'category',
    });

    expect(repository.getPaginated).toHaveBeenCalledWith({
      skip: 0,
      take: 10,
      orderBy: { category: { name: 'desc' } },
      where: undefined,
    });
  });

  it('applies defaults, filters, searchTerm and clamps pageSize', async () => {
    const repository = createProductRepositoryMock({
      getPaginated: jest.fn().mockResolvedValue({ data: [], total: 0 }),
    });

    const useCase = new GetProductsPaginatedUseCase(repository);
    await useCase.execute({
      page: 0,
      pageSize: 500,
      orderBy: 'unknownField',
      searchTerm: '  cafe  ',
      filters: { isActive: false },
    });

    expect(repository.getPaginated).toHaveBeenCalledWith({
      skip: 0,
      take: 100,
      orderBy: { name: 'desc' },
      where: {
        isActive: false,
        OR: [
          { name: { contains: 'cafe', mode: 'insensitive' } },
          { sku: { contains: 'cafe', mode: 'insensitive' } },
          { description: { contains: 'cafe', mode: 'insensitive' } },
        ],
      },
    });
  });
});
