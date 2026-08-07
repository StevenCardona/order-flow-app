import type { AuditUserRef } from '@/domain/shared/audit-user.ref';
import type { UserWithInclude } from '@/persistence/repositories/auth/users/types/include/user.include';

export interface UserRoleRef {
  name: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  document: string;
  fullName: string;
  cellphone: string | null;
  roleId: string;
  isSystemUser: boolean;
  isActive: boolean;
  mustChangePassword: boolean;
  sessionStartedAt: Date | null;
  sessionEndedAt: Date | null;
  createdBy: string | null;
  createdAt: Date;
  updatedBy: string | null;
  updatedAt: Date | null;
  role?: UserRoleRef | null;
  createdByUser?: AuditUserRef | null;
  updatedByUser?: AuditUserRef | null;
}

export function UserToDomain(user: UserWithInclude): User {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    passwordHash: user.passwordHash,
    document: user.document,
    fullName: user.fullName,
    cellphone: user.cellphone,
    roleId: user.roleId,
    isSystemUser: user.isSystemUser,
    isActive: user.isActive,
    mustChangePassword: user.mustChangePassword,
    sessionStartedAt: user.sessionStartedAt,
    sessionEndedAt: user.sessionEndedAt,
    createdBy: user.createdBy,
    createdAt: user.createdAt,
    updatedBy: user.updatedBy,
    updatedAt: user.updatedAt,
    role: user.role ?? null,
    createdByUser: user.createdByUser ?? null,
    updatedByUser: user.updatedByUser ?? null,
  };
}
