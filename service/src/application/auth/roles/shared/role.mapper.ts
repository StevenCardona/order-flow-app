import { RoleWithAudit } from '@/persistence/repositories/auth/roles/role.include';
import { RoleResponseDTO } from './role.response';

export function toRoleResponse(role: RoleWithAudit): RoleResponseDTO {
  return {
    id: role.id,
    name: role.name,
    description: role.description,
    isActive: role.isActive,
    isSystemRole: role.isSystemRole,
    createdBy: role.createdBy,
    createdByName: role.createdByUser?.username || null,
    createdAt: role.createdAt,
    updatedByName: role.updatedByUser?.username || null,
    updatedAt: role.updatedAt,
  };
}
