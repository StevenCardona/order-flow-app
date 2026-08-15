import type { Product } from '@/domain/products/product.entity';
import { IProductRepository } from '@/infrastructure/ports';

type ProductFixture = Partial<Product> & Pick<Product, 'id' | 'name' | 'sku' | 'categoryId'>;

export function makeProductWithInclude(overrides: ProductFixture): Product {
  return {
    id: overrides.id,
    categoryId: overrides.categoryId,
    name: overrides.name,
    description: overrides.description ?? null,
    sku: overrides.sku,
    stock: overrides.stock ?? 999,
    price: overrides.price ?? '10.00',
    comparedPrice: overrides.comparedPrice ?? null,
    weight: overrides.weight ?? null,
    isFragile: overrides.isFragile ?? false,
    isActive: overrides.isActive ?? true,
    imageUrl: overrides.imageUrl ?? null,
    createdBy: overrides.createdBy ?? 'user-1',
    createdAt: overrides.createdAt ?? new Date('2026-01-01T00:00:00.000Z'),
    updatedBy: overrides.updatedBy ?? null,
    updatedAt: overrides.updatedAt ?? null,
    category: overrides.category ?? { id: overrides.categoryId, name: 'Bebidas' },
    createdByUser: overrides.createdByUser ?? null,
    updatedByUser: overrides.updatedByUser ?? null,
  };
}

export function createProductRepositoryMock(
  overrides: Partial<jest.Mocked<IProductRepository>> = {},
): jest.Mocked<IProductRepository> {
  return {
    create: jest.fn(),
    update: jest.fn(),
    getById: jest.fn(),
    getBySku: jest.fn(),
    getAll: jest.fn(),
    getPaginated: jest.fn(),
    getMostOrdered: jest.fn(),
    ...overrides,
  };
}
