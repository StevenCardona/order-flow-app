import { NotFoundError } from '@/infrastructure/errors';
import {
  createProductRepositoryMock,
  makeProductWithInclude,
} from '@/application/products/shared/testing/product.test-helpers';
import { GetProductByIdUseCase } from '@/application/products/get-product-by-id/get-product-by-id.usecase';

describe('GetProductByIdUseCase', () => {
  it('returns the product when it exists', async () => {
    const product = makeProductWithInclude({
      id: 'prod-1',
      categoryId: 'cat-1',
      name: 'Café Premium',
      sku: 'SKU-001',
      createdByUser: { username: 'admin' },
      category: { id: 'cat-1', name: 'Bebidas' },
    });

    const repository = createProductRepositoryMock({
      getById: jest.fn().mockResolvedValue(product),
    });

    const useCase = new GetProductByIdUseCase(repository);
    const result = await useCase.execute('prod-1');

    expect(repository.getById).toHaveBeenCalledWith('prod-1');
    expect(result).toEqual(product);
  });

  it('throws NotFoundError when the product does not exist', async () => {
    const repository = createProductRepositoryMock({
      getById: jest.fn().mockResolvedValue(null),
    });

    const useCase = new GetProductByIdUseCase(repository);

    await expect(useCase.execute('missing')).rejects.toBeInstanceOf(NotFoundError);
  });
});
