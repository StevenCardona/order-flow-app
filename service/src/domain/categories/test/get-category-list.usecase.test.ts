import {
  createCategoryRepositoryMock,
  makeCategoryWithAudit,
} from '@/application/categories/shared/testing/category.test-helpers';
import { GetCategoryListUseCase } from '@/application/categories/get-category-list/get-category-list.usecase';

describe('GetCategoryListUseCase', () => {
  it('returns categories from the repository', async () => {
    const categories = [
      makeCategoryWithAudit({
        id: 'cat-1',
        name: 'Bebidas',
        icon: 'coffee',
        createdByUser: { username: 'admin' },
      }),
      makeCategoryWithAudit({
        id: 'cat-2',
        name: 'Snacks',
        isActive: false,
        updatedByUser: { username: 'admin' },
        updatedAt: new Date('2026-02-01T00:00:00.000Z'),
      }),
    ];

    const repository = createCategoryRepositoryMock({
      getAll: jest.fn().mockResolvedValue(categories),
    });

    const useCase = new GetCategoryListUseCase(repository);
    const result = await useCase.execute();

    expect(repository.getAll).toHaveBeenCalledWith(false);
    expect(result).toEqual(categories);
  });
});
