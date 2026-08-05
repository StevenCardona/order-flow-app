import { GetRoleByIdUseCase } from './get-role-by-id.usecase';
import { NotFoundError } from '@/infrastructure/errors/app-errors';
import {
  createRoleRepositoryMock,
  makeRoleWithAudit,
} from '../shared/testing/role.test-helpers';

describe('GetRoleByIdUseCase', () => {
  it('returns the role when it exists', async () => {
    const role = makeRoleWithAudit({
      id: 'role-1',
      name: 'vendedor',
      createdByUser: { username: 'admin' },
    });

    const repository = createRoleRepositoryMock({
      getById: jest.fn().mockResolvedValue(role),
    });

    const useCase = new GetRoleByIdUseCase(repository);
    const result = await useCase.execute('role-1');

    expect(repository.getById).toHaveBeenCalledWith('role-1');
    expect(result.id).toBe('role-1');
    expect(result.createdByName).toBe('admin');
  });

  it('throws NotFoundError when the role does not exist', async () => {
    const repository = createRoleRepositoryMock({
      getById: jest.fn().mockResolvedValue(null),
    });

    const useCase = new GetRoleByIdUseCase(repository);

    await expect(useCase.execute('missing')).rejects.toBeInstanceOf(NotFoundError);
  });
});
