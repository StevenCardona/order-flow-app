import { ForbiddenError, NotFoundError } from '@/infrastructure/errors/app-errors';
import { HashService } from '@/infrastructure/services/hash.service';
import { IRoleRepository } from '@/persistence/types/interfaces/auth/irole.repository';
import { IUserRepository } from '@/persistence/types/interfaces/auth/iuser.repository';
import { toUserResponse } from '../shared/user.mapper';
import { UserResponseDTO } from '../shared/user.response';
import { UpdateUserDTO } from './update-user.model';

export class UpdateUserUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly roleRepository: IRoleRepository,
  ) {}

  /**
   * Updates a user after validating existence, system-user restrictions, and role changes.
   * @param id - Identifier of the user to update.
   * @param data - Partial update payload from the API.
   * @returns Mapped user response DTO for the controller.
   */
  async execute(id: string, data: UpdateUserDTO): Promise<UserResponseDTO> {
    // Load the user that will be updated.
    const existingUser = await this.userRepository.getById(id);

    if (!existingUser) {
      throw new NotFoundError('No se encontró el usuario.');
    }

    // Block forbidden mutations on system users.
    if (existingUser.isSystemUser) {
      if (data.isActive === false) {
        throw new ForbiddenError('No se puede inactivar un usuario del sistema.');
      }
      if (data.mustChangePassword === true) {
        throw new ForbiddenError('No se puede restablecer la clave de un usuario del sistema.');
      }
    }

    // Validate the new role when the role assignment is changing.
    if (data.roleId !== undefined && data.roleId !== existingUser.roleId) {
      const role = await this.roleRepository.getById(data.roleId);
      if (!role) {
        throw new NotFoundError('No se encontró el rol.');
      }
    }

    const updatePayload: UpdateUserDTO = { ...data };

    // Reset password to the hashed document when a password reset is requested.
    if (data.mustChangePassword === true) {
      updatePayload.passwordHash = await HashService.hash(existingUser.document);
      updatePayload.mustChangePassword = true;
    }

    // Persist the user update.
    const user = await this.userRepository.update(id, updatePayload);
    // Map the persisted entity to the API response DTO.
    return toUserResponse(user);
  }
}
