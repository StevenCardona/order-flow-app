import { NotFoundError } from '@/infrastructure/errors';
import {
  createCategoryRepositoryMock,
  makeCategoryWithAudit,
} from '@/application/categories/shared/testing/category.test-helpers';
import { GetCategoryByIdUseCase } from '@/application/categories/get-category-by-id/get-category-by-id.usecase';

describe('GetCategoryByIdUseCase', () => {
  it('returns the category when it exists', async () => {
    const category = makeCategoryWithAudit({
      id: 'cat-1',
      name: 'Bebidas',
      icon: 'coffee',
      createdByUser: { username: 'admin' },
    });

    const repository = createCategoryRepositoryMock({
      getById: jest.fn().mockResolvedValue(category),
    });

    const useCase = new GetCategoryByIdUseCase(repository);
    const result = await useCase.execute('cat-1');

    expect(repository.getById).toHaveBeenCalledWith('cat-1');
    expect(result).toEqual(category);
  });

  it('throws NotFoundError when the category does not exist', async () => {
    const repository = createCategoryRepositoryMock({
      getById: jest.fn().mockResolvedValue(null),
    });

    const useCase = new GetCategoryByIdUseCase(repository);

    await expect(useCase.execute('missing')).rejects.toBeInstanceOf(NotFoundError);
  });
});
