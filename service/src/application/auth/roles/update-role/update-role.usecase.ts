import { ConflictError, ForbiddenError, NotFoundError } from '@/infrastructure/errors/app-errors';
import { IRoleRepository } from '@/persistence/types/interfaces/auth/irole.repository';
import { toRoleResponse } from '../shared/role.mapper';
import { RoleResponseDTO } from '../shared/role.response';
import { UpdateRoleDTO } from './update-role.model';

export class UpdateRoleUseCase {
  constructor(private readonly repository: IRoleRepository) {}

  /**
   * Updates a role after validating existence, system-role restrictions, and name uniqueness.
   * @param id - Identifier of the role to update.
   * @param data - Partial update payload from the API.
   * @returns Mapped role response DTO for the controller.
   */
  async execute(id: string, data: UpdateRoleDTO): Promise<RoleResponseDTO> {
    // Load the role that will be updated.
    const existingRole = await this.repository.getById(id);

    if (!existingRole) {
      throw new NotFoundError('No se encontró el rol.');
    }

    // Block mutations on system roles.
    if (existingRole.isSystemRole) {
      throw new ForbiddenError('Los roles del sistema no se pueden modificar.');
    }

    // Ensure the new name does not collide with another role.
    if (data.name !== undefined && data.name !== existingRole.name) {
      const roleWithSameName = await this.repository.getByName(data.name);
      if (roleWithSameName && roleWithSameName.id !== id) {
        throw new ConflictError(`Ya existe un rol con el nombre ${data.name}.`);
      }
    }

    // Persist the role update.
    const role = await this.repository.update(id, data);
    // Map the persisted entity to the API response DTO.
    return toRoleResponse(role);
  }
}
