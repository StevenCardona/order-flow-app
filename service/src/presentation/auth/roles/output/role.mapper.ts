import type { Role } from '@/domain/auth/roles/role.entity';
import { RoleResponseDTO } from './role.response';

/**
 * Maps a domain role to the API response DTO.
 * Resolves createdByName/updatedByName from nested audit users.
 */
export function toRoleResponse(role: Role): RoleResponseDTO {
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
