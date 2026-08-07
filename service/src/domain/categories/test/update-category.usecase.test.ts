import { ConflictError, NotFoundError } from '@/infrastructure/errors';
import {
  createCategoryRepositoryMock,
  makeCategoryWithAudit,
} from '@/application/categories/shared/testing/category.test-helpers';
import { UpdateCategoryUseCase } from '@/application/categories/update-category/update-category.usecase';

describe('UpdateCategoryUseCase', () => {
  const existing = makeCategoryWithAudit({
    id: 'cat-1',
    name: 'Bebidas',
    description: 'Café',
    createdByUser: { username: 'admin' },
  });

  it('updates only provided fields', async () => {
    const updated = makeCategoryWithAudit({
      ...existing,
      description: 'Café actualizado',
      isActive: false,
      updatedBy: 'user-2',
      updatedByUser: { username: 'editor' },
      updatedAt: new Date('2026-03-01T00:00:00.000Z'),
    });

    const repository = createCategoryRepositoryMock({
      getById: jest.fn().mockResolvedValue(existing),
      update: jest.fn().mockResolvedValue(updated),
    });

    const useCase = new UpdateCategoryUseCase(repository);
    const result = await useCase.execute('cat-1', {
      description: 'Café actualizado',
      isActive: false,
      updatedBy: 'user-2',
    });

    expect(repository.getByName).not.toHaveBeenCalled();
    expect(repository.update).toHaveBeenCalledWith('cat-1', {
      description: 'Café actualizado',
      isActive: false,
      updatedBy: 'user-2',
    });
    expect(result).toEqual(updated);
  });

  it('throws NotFoundError when the category does not exist', async () => {
    const repository = createCategoryRepositoryMock({
      getById: jest.fn().mockResolvedValue(null),
    });

    const useCase = new UpdateCategoryUseCase(repository);

    await expect(
      useCase.execute('missing', {
        name: 'x',
        updatedBy: 'user-2',
      }),
    ).rejects.toBeInstanceOf(NotFoundError);

    expect(repository.update).not.toHaveBeenCalled();
  });

  it('throws ConflictError when renaming to an existing name', async () => {
    const repository = createCategoryRepositoryMock({
      getById: jest.fn().mockResolvedValue(existing),
      getByName: jest.fn().mockResolvedValue(
        makeCategoryWithAudit({ id: 'cat-2', name: 'Snacks' }),
      ),
    });

    const useCase = new UpdateCategoryUseCase(repository);

    await expect(
      useCase.execute('cat-1', {
        name: 'Snacks',
        updatedBy: 'user-2',
      }),
    ).rejects.toBeInstanceOf(ConflictError);

    expect(repository.update).not.toHaveBeenCalled();
  });
});
