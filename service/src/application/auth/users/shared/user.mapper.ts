import { UserWithInclude } from '@/persistence/repositories/auth/users/user.include';
import { UserResponseDTO } from './user.response';

/**
 * Maps a persisted user (with role and audit relations) to the API response DTO.
 * Resolves createdByName/updatedByName from nested audit users and roleName from the role relation.
 * @param user - User entity with includes loaded from persistence.
 * @returns User response DTO for the controller.
 */
export function toUserResponse(user: UserWithInclude): UserResponseDTO {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    document: user.document,
    fullName: user.fullName,
    cellphone: user.cellphone,
    roleId: user.roleId,
    roleName: user.role.name,
    isSystemUser: user.isSystemUser,
    isActive: user.isActive,
    mustChangePassword: user.mustChangePassword,
    sessionStartedAt: user.sessionStartedAt,
    sessionEndedAt: user.sessionEndedAt,
    createdBy: user.createdBy,
    createdByName: user.createdByUser?.username || null,
    createdAt: user.createdAt,
    updatedBy: user.updatedBy,
    updatedByName: user.updatedByUser?.username || null,
    updatedAt: user.updatedAt,
  };
}
