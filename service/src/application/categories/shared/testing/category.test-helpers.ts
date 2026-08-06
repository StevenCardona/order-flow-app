import { CategoryWithAudit } from '@/persistence/repositories/categories/category/category.include';
import { ICategoryRepository } from '@/persistence/types/interfaces/categories/icategory.repository';

type CategoryFixture = Partial<CategoryWithAudit> & Pick<CategoryWithAudit, 'id' | 'name'>;

export function makeCategoryWithAudit(overrides: CategoryFixture): CategoryWithAudit {
  return {
    id: overrides.id,
    name: overrides.name,
    description: overrides.description ?? null,
    color: overrides.color ?? null,
    icon: overrides.icon ?? null,
    isActive: overrides.isActive ?? true,
    imageUrl: overrides.imageUrl ?? null,
    createdBy: overrides.createdBy ?? 'user-1',
    createdAt: overrides.createdAt ?? new Date('2026-01-01T00:00:00.000Z'),
    updatedBy: overrides.updatedBy ?? null,
    updatedAt: overrides.updatedAt ?? null,
    createdByUser: overrides.createdByUser ?? null,
    updatedByUser: overrides.updatedByUser ?? null,
  };
}

export function createCategoryRepositoryMock(
  overrides: Partial<jest.Mocked<ICategoryRepository>> = {},
): jest.Mocked<ICategoryRepository> {
  return {
    create: jest.fn(),
    update: jest.fn(),
    getById: jest.fn(),
    getByName: jest.fn(),
    getAll: jest.fn(),
    ...overrides,
  };
}
