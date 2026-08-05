import { UpdateRoleUseCase } from './update-role.usecase';
import { ConflictError, ForbiddenError, NotFoundError } from '@/infrastructure/errors/app-errors';
import {
  createRoleRepositoryMock,
  makeRoleWithAudit,
} from '../shared/testing/role.test-helpers';

describe('UpdateRoleUseCase', () => {
  const existing = makeRoleWithAudit({
    id: 'role-1',
    name: 'vendedor',
    description: 'Sales',
    createdByUser: { username: 'admin' },
  });

  it('updates a role when it exists and the name is free', async () => {
    const updated = makeRoleWithAudit({
      ...existing,
      description: 'Sales updated',
      updatedBy: 'user-2',
      updatedByUser: { username: 'editor' },
      updatedAt: new Date('2026-03-01T00:00:00.000Z'),
    });

    const repository = createRoleRepositoryMock({
      getById: jest.fn().mockResolvedValue(existing),
      getByName: jest.fn().mockResolvedValue(null),
      update: jest.fn().mockResolvedValue(updated),
    });

    const useCase = new UpdateRoleUseCase(repository);
    const result = await useCase.execute('role-1', {
      name: 'vendedor',
      description: 'Sales updated',
      isActive: true,
      updatedBy: 'user-2',
    });

    expect(repository.update).toHaveBeenCalledWith('role-1', {
      name: 'vendedor',
      description: 'Sales updated',
      isActive: true,
      updatedBy: 'user-2',
    });
    expect(result.description).toBe('Sales updated');
    expect(result.updatedByName).toBe('editor');
  });

  it('throws NotFoundError when the role does not exist', async () => {
    const repository = createRoleRepositoryMock({
      getById: jest.fn().mockResolvedValue(null),
    });

    const useCase = new UpdateRoleUseCase(repository);

    await expect(
      useCase.execute('missing', {
        name: 'x',
        description: null,
        isActive: true,
        updatedBy: 'user-2',
      }),
    ).rejects.toBeInstanceOf(NotFoundError);

    expect(repository.update).not.toHaveBeenCalled();
  });

  it('throws ForbiddenError when updating a system role', async () => {
    const repository = createRoleRepositoryMock({
      getById: jest.fn().mockResolvedValue(
        makeRoleWithAudit({
          id: 'role-sys',
          name: 'admin',
          isSystemRole: true,
        }),
      ),
    });

    const useCase = new UpdateRoleUseCase(repository);

    await expect(
      useCase.execute('role-sys', {
        name: 'admin',
        description: null,
        isActive: false,
        updatedBy: 'user-2',
      }),
    ).rejects.toBeInstanceOf(ForbiddenError);

    expect(repository.update).not.toHaveBeenCalled();
  });

  it('throws ConflictError when renaming to an existing name', async () => {
    const repository = createRoleRepositoryMock({
      getById: jest.fn().mockResolvedValue(existing),
      getByName: jest.fn().mockResolvedValue(makeRoleWithAudit({ id: 'role-2', name: 'supervisor' })),
    });

    const useCase = new UpdateRoleUseCase(repository);

    await expect(
      useCase.execute('role-1', {
        name: 'supervisor',
        description: null,
        isActive: true,
        updatedBy: 'user-2',
      }),
    ).rejects.toBeInstanceOf(ConflictError);

    expect(repository.update).not.toHaveBeenCalled();
  });
});
