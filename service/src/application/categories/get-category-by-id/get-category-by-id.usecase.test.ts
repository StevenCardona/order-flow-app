import { NotFoundError } from '@/infrastructure/errors/app-errors';
import {
  createCategoryRepositoryMock,
  makeCategoryWithAudit,
} from '../shared/testing/category.test-helpers';
import { GetCategoryByIdUseCase } from './get-category-by-id.usecase';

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
    expect(result.id).toBe('cat-1');
    expect(result.icon).toBe('coffee');
    expect(result.createdByName).toBe('admin');
  });

  it('throws NotFoundError when the category does not exist', async () => {
    const repository = createCategoryRepositoryMock({
      getById: jest.fn().mockResolvedValue(null),
    });

    const useCase = new GetCategoryByIdUseCase(repository);

    await expect(useCase.execute('missing')).rejects.toBeInstanceOf(NotFoundError);
  });
});
