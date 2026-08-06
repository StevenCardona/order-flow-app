import {
  createCategoryRepositoryMock,
  makeCategoryWithAudit,
} from '@/application/categories/shared/testing/category.test-helpers';
import { ConflictError, NotFoundError } from '@/infrastructure/errors/app-errors';
import {
  createProductRepositoryMock,
  makeProductWithInclude,
} from '../shared/testing/product.test-helpers';
import { CreateProductUseCase } from './create-product.usecase';

describe('CreateProductUseCase', () => {
  it('creates a product when category exists and sku is available', async () => {
    const created = makeProductWithInclude({
      id: 'prod-1',
      categoryId: 'cat-1',
      name: 'Café Premium',
      sku: 'SKU-001',
      price: { toString: () => '25.50' } as ReturnType<typeof makeProductWithInclude>['price'],
      createdBy: 'user-1',
      createdByUser: { username: 'admin' },
      category: { id: 'cat-1', name: 'Bebidas' },
    });

    const productRepository = createProductRepositoryMock({
      getBySku: jest.fn().mockResolvedValue(null),
      create: jest.fn().mockResolvedValue(created),
    });
    const categoryRepository = createCategoryRepositoryMock({
      getById: jest.fn().mockResolvedValue(makeCategoryWithAudit({ id: 'cat-1', name: 'Bebidas' })),
    });

    const useCase = new CreateProductUseCase(productRepository, categoryRepository);
    const result = await useCase.execute({
      categoryId: 'cat-1',
      name: 'Café Premium',
      sku: 'SKU-001',
      price: '25.50',
      createdBy: 'user-1',
    });

    expect(productRepository.create).toHaveBeenCalledWith({
      categoryId: 'cat-1',
      name: 'Café Premium',
      sku: 'SKU-001',
      price: '25.50',
      createdBy: 'user-1',
    });
    expect(result.price).toBe('25.50');
    expect(result.category.name).toBe('Bebidas');
    expect(result.createdByName).toBe('admin');
  });

  it('throws NotFoundError when the category does not exist', async () => {
    const productRepository = createProductRepositoryMock();
    const categoryRepository = createCategoryRepositoryMock({
      getById: jest.fn().mockResolvedValue(null),
    });

    const useCase = new CreateProductUseCase(productRepository, categoryRepository);

    await expect(
      useCase.execute({
        categoryId: 'missing',
        name: 'Café',
        sku: 'SKU-001',
        price: '10.00',
        createdBy: 'user-1',
      }),
    ).rejects.toBeInstanceOf(NotFoundError);

    expect(productRepository.create).not.toHaveBeenCalled();
  });

  it('throws ConflictError when the sku already exists', async () => {
    const productRepository = createProductRepositoryMock({
      getBySku: jest.fn().mockResolvedValue(
        makeProductWithInclude({ id: 'prod-1', categoryId: 'cat-1', name: 'Otro', sku: 'SKU-001' }),
      ),
    });
    const categoryRepository = createCategoryRepositoryMock({
      getById: jest.fn().mockResolvedValue(makeCategoryWithAudit({ id: 'cat-1', name: 'Bebidas' })),
    });

    const useCase = new CreateProductUseCase(productRepository, categoryRepository);

    await expect(
      useCase.execute({
        categoryId: 'cat-1',
        name: 'Café',
        sku: 'SKU-001',
        price: '10.00',
        createdBy: 'user-1',
      }),
    ).rejects.toBeInstanceOf(ConflictError);

    expect(productRepository.create).not.toHaveBeenCalled();
  });
});
