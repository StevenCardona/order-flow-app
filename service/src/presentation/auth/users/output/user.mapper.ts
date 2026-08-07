import type { User } from '@/domain/auth/users/user.entity';
import { UserResponseDTO } from './user.response';

/**
 * Maps a domain user to the API response DTO.
 */
export function toUserResponse(user: User): UserResponseDTO {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    document: user.document,
    fullName: user.fullName,
    cellphone: user.cellphone,
    roleId: user.roleId,
    roleName: user.role?.name ?? '',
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
