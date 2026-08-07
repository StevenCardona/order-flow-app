import { ForbiddenError, NotFoundError } from '@/infrastructure/errors';
import { HashService } from '@/infrastructure/auth';
import type { User } from '@/domain/auth/users/user.entity';
import { IRoleRepository, IUserRepository } from '@/infrastructure/ports';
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
   * @returns Persisted user with includes.
   */
  async execute(id: string, data: UpdateUserDTO): Promise<User> {
    // Load the user that will be updated.
    const existingUser = await this.userRepository.getById(id);

    if (!existingUser) {
      throw new NotFoundError('No se encontrÃ³ el usuario.');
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
        throw new NotFoundError('No se encontrÃ³ el rol.');
      }
    }

    const updatePayload: UpdateUserDTO = { ...data };

    // Reset password to the hashed document when a password reset is requested.
    if (data.mustChangePassword === true) {
      updatePayload.passwordHash = await HashService.hash(existingUser.document);
      updatePayload.mustChangePassword = true;
    }

    // Persist the user update.
    return this.userRepository.update(id, updatePayload);
  }
}
