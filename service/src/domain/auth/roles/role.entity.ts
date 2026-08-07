import type { AuditUserRef } from '@/domain/shared/audit-user.ref';
import type { RoleWithAudit } from '@/persistence/repositories/auth/roles/types/include/role.include';

export interface Role {
  id: string;
  name: string;
  description: string | null;
  isActive: boolean;
  isSystemRole: boolean;
  createdBy: string | null;
  createdAt: Date;
  updatedBy: string | null;
  updatedAt: Date | null;
  createdByUser?: AuditUserRef | null;
  updatedByUser?: AuditUserRef | null;
}

export function RoleToDomain(role: RoleWithAudit): Role {
  return {
    id: role.id,
    name: role.name,
    description: role.description,
    isActive: role.isActive,
    isSystemRole: role.isSystemRole,
    createdBy: role.createdBy,
    createdAt: role.createdAt,
    updatedBy: role.updatedBy,
    updatedAt: role.updatedAt,
    createdByUser: role.createdByUser ?? null,
    updatedByUser: role.updatedByUser ?? null,
  };
}
