import { CreateUserUseCase } from './create-user.usecase';
import { ConflictError, NotFoundError } from '@/infrastructure/errors/app-errors';
import { HashService } from '@/infrastructure/services/hash.service';
import {
  createRoleRepositoryMock,
  makeRoleWithAudit,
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

describe('CreateUserUseCase', () => {
  const input = {
    username: 'jdoe',
    email: 'jdoe@example.com',
    document: '123456789',
    fullName: 'John Doe',
    cellphone: null,
    roleId: 'role-1',
    createdBy: 'admin-1',
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (HashService.hash as jest.Mock).mockResolvedValue('hashed-document');
  });

  it('creates a user with document as the default password', async () => {
    const created = makeUserWithInclude({
      id: 'user-1',
      username: 'jdoe',
      email: 'jdoe@example.com',
      document: '123456789',
      fullName: 'John Doe',
      passwordHash: 'hashed-document',
      roleId: 'role-1',
      createdBy: 'admin-1',
      createdByUser: { username: 'admin' },
      role: { name: 'seller' },
      mustChangePassword: true,
    });

    const userRepository = createUserRepositoryMock({
      getByEmail: jest.fn().mockResolvedValue(null),
      getByUsername: jest.fn().mockResolvedValue(null),
      getByDocument: jest.fn().mockResolvedValue(null),
      create: jest.fn().mockResolvedValue(created),
    });
    const roleRepository = createRoleRepositoryMock({
      getById: jest.fn().mockResolvedValue(makeRoleWithAudit({ id: 'role-1', name: 'seller' })),
    });

    const useCase = new CreateUserUseCase(userRepository, roleRepository);
    const result = await useCase.execute(input);

    expect(HashService.hash).toHaveBeenCalledWith('123456789');
    expect(userRepository.create).toHaveBeenCalledWith({
      ...input,
      passwordHash: 'hashed-document',
      mustChangePassword: true,
    });
    expect(result.id).toBe('user-1');
    expect(result.mustChangePassword).toBe(true);
  });

  it('throws NotFoundError when the role does not exist', async () => {
    const userRepository = createUserRepositoryMock();
    const roleRepository = createRoleRepositoryMock({
      getById: jest.fn().mockResolvedValue(null),
    });

    const useCase = new CreateUserUseCase(userRepository, roleRepository);

    await expect(useCase.execute(input)).rejects.toBeInstanceOf(NotFoundError);
    expect(userRepository.create).not.toHaveBeenCalled();
  });

  it('throws ConflictError when the email already exists', async () => {
    const userRepository = createUserRepositoryMock({
      getByEmail: jest.fn().mockResolvedValue(makeUserWithInclude({ id: 'u1', username: 'x', email: input.email })),
    });
    const roleRepository = createRoleRepositoryMock({
      getById: jest.fn().mockResolvedValue(makeRoleWithAudit({ id: 'role-1', name: 'seller' })),
    });

    const useCase = new CreateUserUseCase(userRepository, roleRepository);

    await expect(useCase.execute(input)).rejects.toBeInstanceOf(ConflictError);
    expect(userRepository.create).not.toHaveBeenCalled();
  });
});
