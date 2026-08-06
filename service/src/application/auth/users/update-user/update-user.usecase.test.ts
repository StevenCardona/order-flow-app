import { UpdateUserUseCase } from './update-user.usecase';
import { ForbiddenError, NotFoundError } from '@/infrastructure/errors/app-errors';
import { HashService } from '@/infrastructure/services/hash.service';
import {
  createRoleRepositoryMock,
} from '@/application/auth/roles/shared/testing/role.test-helpers';
import {
  createUserRepositoryMock,
  makeUserWithInclude,
} from '../shared/testing/user.test-helpers';

jest.mock('@/infrastructure/services/hash.service', () => ({
  HashService: {
    hash: jest.fn(),
    compare: jest.fn(),
  },
}));

describe('UpdateUserUseCase', () => {
  const existing = makeUserWithInclude({
    id: 'user-1',
    username: 'jdoe',
    email: 'jdoe@example.com',
    document: '123456789',
    fullName: 'John Doe',
  });

  beforeEach(() => {
    jest.clearAllMocks();
    (HashService.hash as jest.Mock).mockResolvedValue('hashed-reset');
  });

  it('updates only provided fields', async () => {
    const updated = makeUserWithInclude({
      ...existing,
      fullName: 'John Updated',
      updatedBy: 'admin-1',
      updatedByUser: { username: 'admin' },
    });

    const userRepository = createUserRepositoryMock({
      getById: jest.fn().mockResolvedValue(existing),
      update: jest.fn().mockResolvedValue(updated),
    });
    const roleRepository = createRoleRepositoryMock();

    const useCase = new UpdateUserUseCase(userRepository, roleRepository);
    const result = await useCase.execute('user-1', {
      fullName: 'John Updated',
      updatedBy: 'admin-1',
    });

    expect(userRepository.update).toHaveBeenCalledWith('user-1', {
      fullName: 'John Updated',
      updatedBy: 'admin-1',
    });
    expect(result.fullName).toBe('John Updated');
  });

  it('resets password to document when mustChangePassword is true', async () => {
    const updated = makeUserWithInclude({
      ...existing,
      mustChangePassword: true,
      passwordHash: 'hashed-reset',
    });

    const userRepository = createUserRepositoryMock({
      getById: jest.fn().mockResolvedValue(existing),
      update: jest.fn().mockResolvedValue(updated),
    });
    const roleRepository = createRoleRepositoryMock();

    const useCase = new UpdateUserUseCase(userRepository, roleRepository);
    await useCase.execute('user-1', {
      mustChangePassword: true,
      updatedBy: 'admin-1',
    });

    expect(HashService.hash).toHaveBeenCalledWith('123456789');
    expect(userRepository.update).toHaveBeenCalledWith('user-1', {
      mustChangePassword: true,
      passwordHash: 'hashed-reset',
      updatedBy: 'admin-1',
    });
  });

  it('throws NotFoundError when the user does not exist', async () => {
    const userRepository = createUserRepositoryMock({
      getById: jest.fn().mockResolvedValue(null),
    });
    const roleRepository = createRoleRepositoryMock();

    const useCase = new UpdateUserUseCase(userRepository, roleRepository);

    await expect(useCase.execute('missing', { fullName: 'X' })).rejects.toBeInstanceOf(NotFoundError);
  });

  it('throws ForbiddenError when inactivating a system user', async () => {
    const userRepository = createUserRepositoryMock({
      getById: jest.fn().mockResolvedValue(
        makeUserWithInclude({
          id: 'sys-1',
          username: 'system',
          email: 'system@example.com',
          isSystemUser: true,
        }),
      ),
    });
    const roleRepository = createRoleRepositoryMock();

    const useCase = new UpdateUserUseCase(userRepository, roleRepository);

    await expect(useCase.execute('sys-1', { isActive: false })).rejects.toBeInstanceOf(ForbiddenError);
    expect(userRepository.update).not.toHaveBeenCalled();
  });

  it('throws ForbiddenError when resetting password of a system user', async () => {
    const userRepository = createUserRepositoryMock({
      getById: jest.fn().mockResolvedValue(
        makeUserWithInclude({
          id: 'sys-1',
          username: 'system',
          email: 'system@example.com',
          isSystemUser: true,
        }),
      ),
    });
    const roleRepository = createRoleRepositoryMock();

    const useCase = new UpdateUserUseCase(userRepository, roleRepository);

    await expect(
      useCase.execute('sys-1', { mustChangePassword: true }),
    ).rejects.toBeInstanceOf(ForbiddenError);
  });

  it('throws NotFoundError when updating to a missing role', async () => {
    const userRepository = createUserRepositoryMock({
      getById: jest.fn().mockResolvedValue(existing),
    });
    const roleRepository = createRoleRepositoryMock({
      getById: jest.fn().mockResolvedValue(null),
    });

    const useCase = new UpdateUserUseCase(userRepository, roleRepository);

    await expect(useCase.execute('user-1', { roleId: 'missing-role' })).rejects.toBeInstanceOf(
      NotFoundError,
    );
    expect(roleRepository.getById).toHaveBeenCalledWith('missing-role');
  });

  it('does not re-validate role when roleId stays the same', async () => {
    const updated = makeUserWithInclude({ ...existing, fullName: 'Same role' });
    const userRepository = createUserRepositoryMock({
      getById: jest.fn().mockResolvedValue(existing),
      update: jest.fn().mockResolvedValue(updated),
    });
    const roleRepository = createRoleRepositoryMock({
      getById: jest.fn(),
    });

    const useCase = new UpdateUserUseCase(userRepository, roleRepository);
    await useCase.execute('user-1', { roleId: existing.roleId, fullName: 'Same role' });

    expect(roleRepository.getById).not.toHaveBeenCalled();
  });
});
