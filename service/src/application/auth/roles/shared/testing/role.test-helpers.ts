import { RoleWithAudit } from '@/persistence/repositories/auth/roles/role.include';
import { IRoleRepository } from '@/persistence/types/interfaces/auth/irole.repository';

type RoleFixture = Partial<RoleWithAudit> & Pick<RoleWithAudit, 'id' | 'name'>;

export function makeRoleWithAudit(overrides: RoleFixture): RoleWithAudit {
  return {
    id: overrides.id,
    name: overrides.name,
    description: overrides.description ?? null,
    isActive: overrides.isActive ?? true,
    isSystemRole: overrides.isSystemRole ?? false,
    createdBy: overrides.createdBy ?? null,
    createdAt: overrides.createdAt ?? new Date('2026-01-01T00:00:00.000Z'),
    updatedBy: overrides.updatedBy ?? null,
    updatedAt: overrides.updatedAt ?? null,
    createdByUser: overrides.createdByUser ?? null,
    updatedByUser: overrides.updatedByUser ?? null,
  };
}

export function createRoleRepositoryMock(
  overrides: Partial<jest.Mocked<IRoleRepository>> = {},
): jest.Mocked<IRoleRepository> {
  return {
    create: jest.fn(),
    update: jest.fn(),
    getById: jest.fn(),
    getByName: jest.fn(),
    getAll: jest.fn(),
    ...overrides,
  };
}
