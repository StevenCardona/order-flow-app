import {
  createCategoryRepositoryMock,
  makeCategoryWithAudit,
} from '@/application/categories/shared/testing/category.test-helpers';
import { ConflictError, NotFoundError } from '@/infrastructure/errors/app-errors';
import {
  createProductRepositoryMock,
  makeProductWithInclude,
} from '../shared/testing/product.test-helpers';
import { UpdateProductUseCase } from './update-product.usecase';

describe('UpdateProductUseCase', () => {
  const existing = makeProductWithInclude({
    id: 'prod-1',
    categoryId: 'cat-1',
    name: 'Café Premium',
    sku: 'SKU-001',
    createdByUser: { username: 'admin' },
  });

  it('updates only provided fields', async () => {
    const updated = makeProductWithInclude({
      ...existing,
      name: 'Café Actualizado',
      isActive: false,
      updatedBy: 'user-2',
      updatedByUser: { username: 'editor' },
      updatedAt: new Date('2026-03-01T00:00:00.000Z'),
    });

    const productRepository = createProductRepositoryMock({
      getById: jest.fn().mockResolvedValue(existing),
      update: jest.fn().mockResolvedValue(updated),
    });
    const categoryRepository = createCategoryRepositoryMock();

    const useCase = new UpdateProductUseCase(productRepository, categoryRepository);
    const result = await useCase.execute('prod-1', {
      name: 'Café Actualizado',
      isActive: false,
      updatedBy: 'user-2',
    });

    expect(categoryRepository.getById).not.toHaveBeenCalled();
    expect(productRepository.getBySku).not.toHaveBeenCalled();
    expect(productRepository.update).toHaveBeenCalledWith('prod-1', {
      name: 'Café Actualizado',
      isActive: false,
      updatedBy: 'user-2',
    });
    expect(result.name).toBe('Café Actualizado');
    expect(result.isActive).toBe(false);
    expect(result.updatedByName).toBe('editor');
  });

  it('throws NotFoundError when the product does not exist', async () => {
    const productRepository = createProductRepositoryMock({
      getById: jest.fn().mockResolvedValue(null),
    });
    const categoryRepository = createCategoryRepositoryMock();

    const useCase = new UpdateProductUseCase(productRepository, categoryRepository);

    await expect(
      useCase.execute('missing', {
        name: 'x',
        updatedBy: 'user-2',
      }),
    ).rejects.toBeInstanceOf(NotFoundError);

    expect(productRepository.update).not.toHaveBeenCalled();
  });

  it('throws NotFoundError when the new category does not exist', async () => {
    const productRepository = createProductRepositoryMock({
      getById: jest.fn().mockResolvedValue(existing),
    });
    const categoryRepository = createCategoryRepositoryMock({
      getById: jest.fn().mockResolvedValue(null),
    });

    const useCase = new UpdateProductUseCase(productRepository, categoryRepository);

    await expect(
      useCase.execute('prod-1', {
        categoryId: 'missing-cat',
        updatedBy: 'user-2',
      }),
    ).rejects.toBeInstanceOf(NotFoundError);

    expect(productRepository.update).not.toHaveBeenCalled();
  });

  it('throws ConflictError when changing sku to an existing one', async () => {
    const productRepository = createProductRepositoryMock({
      getById: jest.fn().mockResolvedValue(existing),
      getBySku: jest.fn().mockResolvedValue(
        makeProductWithInclude({
          id: 'prod-2',
          categoryId: 'cat-1',
          name: 'Otro',
          sku: 'SKU-999',
        }),
      ),
    });
    const categoryRepository = createCategoryRepositoryMock({
      getById: jest.fn().mockResolvedValue(makeCategoryWithAudit({ id: 'cat-1', name: 'Bebidas' })),
    });

    const useCase = new UpdateProductUseCase(productRepository, categoryRepository);

    await expect(
      useCase.execute('prod-1', {
        sku: 'SKU-999',
        updatedBy: 'user-2',
      }),
    ).rejects.toBeInstanceOf(ConflictError);

    expect(productRepository.update).not.toHaveBeenCalled();
  });
});
