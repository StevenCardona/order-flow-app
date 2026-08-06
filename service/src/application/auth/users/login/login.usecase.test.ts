import { LoginUseCase } from './login.usecase';
import { UnauthorizedError } from '@/infrastructure/errors/app-errors';
import { HashService } from '@/infrastructure/services/hash.service';
import { JwtService } from '@/infrastructure/services/jwt.service';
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

jest.mock('@/infrastructure/services/jwt.service', () => ({
  JwtService: {
    sign: jest.fn(),
    verify: jest.fn(),
  },
}));

describe('LoginUseCase', () => {
  const user = makeUserWithInclude({
    id: 'user-1',
    username: 'jdoe',
    email: 'jdoe@example.com',
    fullName: 'John Doe',
    passwordHash: 'hashed',
    roleId: 'role-seller',
    role: { name: 'seller' },
    mustChangePassword: true,
  });

  beforeEach(() => {
    jest.clearAllMocks();
    (JwtService.sign as jest.Mock).mockReturnValue('jwt-token');
  });

  it('returns authenticate user with token when credentials are valid', async () => {
    const repository = createUserRepositoryMock({
      getByEmail: jest.fn().mockResolvedValue(user),
    });
    (HashService.compare as jest.Mock).mockResolvedValue(true);

    const useCase = new LoginUseCase(repository);
    const result = await useCase.execute({
      email: 'jdoe@example.com',
      password: '123456789',
    });

    expect(HashService.compare).toHaveBeenCalledWith('123456789', 'hashed');
    expect(JwtService.sign).toHaveBeenCalledWith({
      sub: 'user-1',
      email: 'jdoe@example.com',
      username: 'jdoe',
      role: 'seller',
    });
    expect(result).toEqual({
      token: 'jwt-token',
      id: 'user-1',
      username: 'jdoe',
      email: 'jdoe@example.com',
      fullName: 'John Doe',
      roleId: 'role-seller',
      roleName: 'seller',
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
  });
});
