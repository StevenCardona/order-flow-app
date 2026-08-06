import { ConflictError } from '@/infrastructure/errors/app-errors';
import {
  createCategoryRepositoryMock,
  makeCategoryWithAudit,
} from '../shared/testing/category.test-helpers';
import { CreateCategoryUseCase } from './create-category.usecase';

describe('CreateCategoryUseCase', () => {
  it('creates a category when the name is available', async () => {
    const created = makeCategoryWithAudit({
      id: 'cat-1',
      name: 'Bebidas',
      description: 'Café y más',
      icon: 'coffee',
      color: '#8B4513',
      createdBy: 'user-1',
      createdByUser: { username: 'admin' },
    });

    const repository = createCategoryRepositoryMock({
      getByName: jest.fn().mockResolvedValue(null),
      create: jest.fn().mockResolvedValue(created),
    });

    const useCase = new CreateCategoryUseCase(repository);
    const result = await useCase.execute({
      name: 'Bebidas',
      description: 'Café y más',
      icon: 'coffee',
      color: '#8B4513',
      createdBy: 'user-1',
    });

    expect(repository.create).toHaveBeenCalledWith({
      name: 'Bebidas',
      description: 'Café y más',
      icon: 'coffee',
      color: '#8B4513',
      createdBy: 'user-1',
    });
    expect(result).toEqual({
      id: 'cat-1',
      name: 'Bebidas',
      description: 'Café y más',
      color: '#8B4513',
      icon: 'coffee',
      isActive: true,
      imageUrl: null,
      createdBy: 'user-1',
      createdByName: 'admin',
      createdAt: created.createdAt,
      updatedBy: null,
      updatedByName: null,
      updatedAt: null,
    });
  });

  it('throws ConflictError when the name already exists', async () => {
    const repository = createCategoryRepositoryMock({
      getByName: jest.fn().mockResolvedValue(
        makeCategoryWithAudit({ id: 'cat-1', name: 'Bebidas' }),
      ),
    });

    const useCase = new CreateCategoryUseCase(repository);

    await expect(
      useCase.execute({
        name: 'Bebidas',
        createdBy: 'user-1',
      }),
    ).rejects.toBeInstanceOf(ConflictError);

    expect(repository.create).not.toHaveBeenCalled();
  });
});
