import {
  createProductRepositoryMock,
  makeProductWithInclude,
} from '@/application/products/shared/testing/product.test-helpers';
import { GetProductsPaginatedUseCase } from '@/application/products/get-products-paginated/get-products-paginated.usecase';

describe('GetProductsPaginatedUseCase', () => {
  it('returns a paginated result with include payloads', async () => {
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
      offset: 5,
      limit: 5,
      page: 2,
      pageSize: 5,
      sort: { field: 'name', direction: 'asc' },
      criteria: { isActive: true, categoryId: 'cat-1' },
    });
    expect(result).toEqual({
      data: products,
      total: 12,
      page: 2,
      pageSize: 5,
      totalPages: 3,
    });
  });

  it('orders by category when orderBy is category', async () => {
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
      offset: 0,
      limit: 10,
      page: 1,
      pageSize: 10,
      sort: { field: 'category', direction: 'desc' },
      criteria: {},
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
      offset: 0,
      limit: 100,
      page: 1,
      pageSize: 100,
      sort: { field: 'name', direction: 'desc' },
      criteria: {
        isActive: false,
        searchTerm: '  cafe  ',
      },
    });
  });
});
