import { CreateRoleUseCase } from './create-role.usecase';
import { ConflictError } from '@/infrastructure/errors/app-errors';
import {
  createRoleRepositoryMock,
  makeRoleWithAudit,
} from '../shared/testing/role.test-helpers';

describe('CreateRoleUseCase', () => {
  it('creates a role when the name is available', async () => {
    const created = makeRoleWithAudit({
      id: 'role-1',
      name: 'supervisor',
      description: 'Manages orders',
      createdBy: 'user-1',
      createdByUser: { username: 'admin' },
    });

    const repository = createRoleRepositoryMock({
      getByName: jest.fn().mockResolvedValue(null),
      create: jest.fn().mockResolvedValue(created),
    });

    const useCase = new CreateRoleUseCase(repository);
    const result = await useCase.execute({
      name: 'supervisor',
      description: 'Manages orders',
      createdBy: 'user-1',
    });

    expect(repository.create).toHaveBeenCalledWith({
      name: 'supervisor',
      description: 'Manages orders',
      createdBy: 'user-1',
    });
    expect(result).toEqual({
      id: 'role-1',
      name: 'supervisor',
      description: 'Manages orders',
      isActive: true,
      isSystemRole: false,
      createdBy: 'user-1',
      createdByName: 'admin',
      createdAt: created.createdAt,
      updatedByName: null,
      updatedAt: null,
    });
  });

  it('throws ConflictError when the name already exists', async () => {
    const repository = createRoleRepositoryMock({
      getByName: jest.fn().mockResolvedValue(makeRoleWithAudit({ id: 'role-1', name: 'admin' })),
    });

    const useCase = new CreateRoleUseCase(repository);

    await expect(
      useCase.execute({
        name: 'admin',
        description: null,
        createdBy: 'user-1',
      }),
    ).rejects.toBeInstanceOf(ConflictError);

    expect(repository.create).not.toHaveBeenCalled();
  });
});
