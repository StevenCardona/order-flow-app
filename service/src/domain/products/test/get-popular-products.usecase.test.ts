import { ICacheService } from '@/infrastructure/cache';
import {
  createProductRepositoryMock,
  makeProductWithInclude,
} from '@/application/products/shared/testing/product.test-helpers';
import { GetPopularProductsUseCase } from '@/application/products/get-popular-products/get-popular-products.usecase';

function createCacheMock(overrides: Partial<jest.Mocked<ICacheService>> = {}): jest.Mocked<ICacheService> {
  return {
    get: jest.fn().mockResolvedValue(null),
    set: jest.fn().mockResolvedValue(undefined),
    del: jest.fn().mockResolvedValue(undefined),
    delByPrefix: jest.fn().mockResolvedValue(undefined),
    ...overrides,
  };
}

describe('GetPopularProductsUseCase', () => {
  it('returns ranked rows from the repository on cache miss and stores them', async () => {
    const product = makeProductWithInclude({
      id: 'prod-1',
      categoryId: 'cat-1',
      name: 'Café',
      sku: 'SKU-001',
      createdByUser: { username: 'admin' },
    });
    const rows = [{ product, orderCount: 5, unitsSold: 20 }];

    const repository = createProductRepositoryMock({
      getMostOrdered: jest.fn().mockResolvedValue(rows),
    });
    const cache = createCacheMock();

    const useCase = new GetPopularProductsUseCase(repository, cache);
    const result = await useCase.execute({ limit: 10 });

    expect(repository.getMostOrdered).toHaveBeenCalledWith(10);
    expect(result).toEqual(rows);
    expect(cache.set).toHaveBeenCalledWith(
      expect.stringContaining('products:popular:10'),
      rows,
      expect.any(Number),
    );
  });

  it('returns cached data without hitting the repository on cache hit', async () => {
    const product = makeProductWithInclude({
      id: 'prod-cached',
      categoryId: 'cat-1',
      name: 'Cached',
      sku: 'SKU-C',
    });
    const cached = [{ product, orderCount: 9, unitsSold: 40 }];

    const repository = createProductRepositoryMock();
    const cache = createCacheMock({
      get: jest.fn().mockResolvedValue(cached),
    });

    const useCase = new GetPopularProductsUseCase(repository, cache);
    const result = await useCase.execute({ limit: 5 });

    expect(result).toBe(cached);
    expect(repository.getMostOrdered).not.toHaveBeenCalled();
    expect(cache.set).not.toHaveBeenCalled();
  });

  it('clamps limit to max 50 and defaults invalid values to 10', async () => {
    const repository = createProductRepositoryMock({
      getMostOrdered: jest.fn().mockResolvedValue([]),
    });
    const cache = createCacheMock();
    const useCase = new GetPopularProductsUseCase(repository, cache);

    await useCase.execute({ limit: 999 });
    expect(repository.getMostOrdered).toHaveBeenLastCalledWith(50);

    await useCase.execute({ limit: 0 });
    expect(repository.getMostOrdered).toHaveBeenLastCalledWith(10);

    await useCase.execute({});
    expect(repository.getMostOrdered).toHaveBeenLastCalledWith(10);
  });
});
