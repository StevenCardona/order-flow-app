import {
  createCategoryRepositoryMock,
  makeCategoryWithAudit,
} from '../shared/testing/category.test-helpers';
import { GetCategoryListUseCase } from './get-category-list.usecase';

describe('GetCategoryListUseCase', () => {
  it('returns all categories mapped to the response DTO', async () => {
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
    expect(result).toHaveLength(2);
    expect(result[0].name).toBe('Bebidas');
    expect(result[0].createdByName).toBe('admin');
    expect(result[1].isActive).toBe(false);
    expect(result[1].updatedByName).toBe('admin');
  });
});
