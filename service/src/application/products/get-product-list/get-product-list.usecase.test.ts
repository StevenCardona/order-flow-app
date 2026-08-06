import {
  createProductRepositoryMock,
  makeProductWithInclude,
} from '../shared/testing/product.test-helpers';
import { GetProductListUseCase } from './get-product-list.usecase';

describe('GetProductListUseCase', () => {
  it('returns all products mapped to the response DTO', async () => {
    const products = [
      makeProductWithInclude({
        id: 'prod-1',
        categoryId: 'cat-1',
        name: 'Café Premium 250g',
        sku: 'CAF-250-001',
        createdByUser: { username: 'admin' },
      }),
      makeProductWithInclude({
        id: 'prod-2',
        categoryId: 'cat-1',
        name: 'Té Verde',
        sku: 'TE-VER-001',
        isActive: false,
        updatedByUser: { username: 'admin' },
        updatedAt: new Date('2026-02-01T00:00:00.000Z'),
      }),
    ];

    const repository = createProductRepositoryMock({
      getAll: jest.fn().mockResolvedValue(products),
    });

    const useCase = new GetProductListUseCase(repository);
    const result = await useCase.execute();

    expect(repository.getAll).toHaveBeenCalledWith(false);
    expect(result).toHaveLength(2);
    expect(result[0].name).toBe('Café Premium 250g');
    expect(result[0].createdByName).toBe('admin');
    expect(result[1].isActive).toBe(false);
  });

  it('passes activeOnly=true to the repository', async () => {
    const repository = createProductRepositoryMock({
      getAll: jest.fn().mockResolvedValue([]),
    });

    const useCase = new GetProductListUseCase(repository);
    await useCase.execute(true);

    expect(repository.getAll).toHaveBeenCalledWith(true);
  });
});
