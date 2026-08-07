import { LoginUseCase } from '@/application/auth/users/login/login.usecase';
import { UnauthorizedError } from '@/infrastructure/errors';
import { HashService, JwtService } from '@/infrastructure/auth';
import {
  createUserRepositoryMock,
  makeUserWithInclude,
} from '@/application/auth/users/shared/testing/user.test-helpers';

jest.mock('@/infrastructure/auth', () => ({
  HashService: {
    hash: jest.fn(),
    compare: jest.fn(),
  },
  JwtService: {
    sign: jest.fn(),
    verify: jest.fn(),
  },
}));

jest.mock('@/application/auth/users/shared/user-session.events', () => ({
  notifySellerSessionStarted: jest.fn(),
  notifySellerSessionEnded: jest.fn(),
}));

import { notifySellerSessionStarted } from '@/application/auth/users/shared/user-session.events';

describe('LoginUseCase', () => {
  const user = makeUserWithInclude({
    id: 'user-1',
    username: 'jdoe',
    email: 'jdoe@example.com',
    fullName: 'John Doe',
    passwordHash: 'hashed',
    roleId: 'role-seller',
    role: { name: 'vendedor' },
    mustChangePassword: true,
  });

  beforeEach(() => {
    jest.clearAllMocks();
    (JwtService.sign as jest.Mock).mockReturnValue('jwt-token');
  });

  it('returns authenticate user with token when credentials are valid', async () => {
    const repository = createUserRepositoryMock({
      getByEmail: jest.fn().mockResolvedValue(user),
      markSessionStarted: jest.fn().mockResolvedValue(user),
    });
    (HashService.compare as jest.Mock).mockResolvedValue(true);

    const useCase = new LoginUseCase(repository);
    const result = await useCase.execute({
      email: 'jdoe@example.com',
      password: '123456789',
    });

    expect(HashService.compare).toHaveBeenCalledWith('123456789', 'hashed');
    expect(repository.markSessionStarted).toHaveBeenCalledWith('user-1', expect.any(Date));
    expect(notifySellerSessionStarted).toHaveBeenCalledWith(user, expect.any(Date));
    expect(JwtService.sign).toHaveBeenCalledWith({
      sub: 'user-1',
      email: 'jdoe@example.com',
      username: 'jdoe',
      role: 'vendedor',
    });
    expect(result).toEqual({
      token: 'jwt-token',
      id: 'user-1',
      username: 'jdoe',
      email: 'jdoe@example.com',
      fullName: 'John Doe',
      roleId: 'role-seller',
      roleName: 'vendedor',
      mustChangePassword: true,
    });
  });

  it('throws UnauthorizedError when the user does not exist', async () => {
    const repository = createUserRepositoryMock({
      getByEmail: jest.fn().mockResolvedValue(null),
    });

    const useCase = new LoginUseCase(repository);

    await expect(
      useCase.execute({ email: 'missing@example.com', password: 'x' }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    expect(repository.markSessionStarted).not.toHaveBeenCalled();
  });

  it('throws UnauthorizedError when the user is inactive', async () => {
    const repository = createUserRepositoryMock({
      getByEmail: jest.fn().mockResolvedValue(makeUserWithInclude({ ...user, isActive: false })),
    });

    const useCase = new LoginUseCase(repository);

    await expect(
      useCase.execute({ email: user.email, password: 'x' }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('throws UnauthorizedError when the password is invalid', async () => {
    const repository = createUserRepositoryMock({
      getByEmail: jest.fn().mockResolvedValue(user),
    });
    (HashService.compare as jest.Mock).mockResolvedValue(false);

    const useCase = new LoginUseCase(repository);

    await expect(
      useCase.execute({ email: user.email, password: 'wrong' }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    expect(repository.markSessionStarted).not.toHaveBeenCalled();
  });
});
