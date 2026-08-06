import { UserWithInclude } from '@/persistence/repositories/auth/users/user.include';
import { IUserRepository } from '@/persistence/types/interfaces/auth/iuser.repository';

type UserFixture = Partial<UserWithInclude> & Pick<UserWithInclude, 'id' | 'username' | 'email'>;

export function makeUserWithInclude(overrides: UserFixture): UserWithInclude {
  return {
    id: overrides.id,
    username: overrides.username,
    email: overrides.email,
    passwordHash: overrides.passwordHash ?? 'hashed-password',
    document: overrides.document ?? '123456789',
    fullName: overrides.fullName ?? 'Test User',
    cellphone: overrides.cellphone ?? null,
    roleId: overrides.roleId ?? 'role-1',
    isSystemUser: overrides.isSystemUser ?? false,
    isActive: overrides.isActive ?? true,
    mustChangePassword: overrides.mustChangePassword ?? true,
    sessionStartedAt: overrides.sessionStartedAt ?? null,
    sessionEndedAt: overrides.sessionEndedAt ?? null,
    createdBy: overrides.createdBy ?? null,
    createdAt: overrides.createdAt ?? new Date('2026-01-01T00:00:00.000Z'),
    updatedBy: overrides.updatedBy ?? null,
    updatedAt: overrides.updatedAt ?? null,
    role: overrides.role ?? { name: 'vendedor' },
    createdByUser: overrides.createdByUser ?? null,
    updatedByUser: overrides.updatedByUser ?? null,
  };
}

export function createUserRepositoryMock(
  overrides: Partial<jest.Mocked<IUserRepository>> = {},
): jest.Mocked<IUserRepository> {
  return {
    create: jest.fn(),
    update: jest.fn(),
    markSessionStarted: jest.fn(),
    markSessionEnded: jest.fn(),
    getById: jest.fn(),
    getByEmail: jest.fn(),
    getByUsername: jest.fn(),
    getByDocument: jest.fn(),
    getAll: jest.fn(),
    getPaginated: jest.fn(),
    ...overrides,
  };
}
