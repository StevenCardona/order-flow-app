import { ConflictError, ForbiddenError, NotFoundError } from '@/infrastructure/errors';
import { IRoleRepository } from '@/infrastructure/ports';
import type { Role } from '@/domain/auth/roles/role.entity';
import { UpdateRoleDTO } from './update-role.model';

export class UpdateRoleUseCase {
  constructor(private readonly repository: IRoleRepository) {}

  /**
   * Updates a role after validating existence, system-role restrictions, and name uniqueness.
   * @param id - Identifier of the role to update.
   * @param data - Partial update payload from the API.
   * @returns Updated role with audit includes.
   */
  async execute(id: string, data: UpdateRoleDTO): Promise<Role> {
    const existingRole = await this.repository.getById(id);

    if (!existingRole) {
      throw new NotFoundError('No se encontró el rol.');
    }

    if (existingRole.isSystemRole) {
      throw new ForbiddenError('Los roles del sistema no se pueden modificar.');
    }

    if (data.name !== undefined && data.name !== existingRole.name) {
      const roleWithSameName = await this.repository.getByName(data.name);
      if (roleWithSameName && roleWithSameName.id !== id) {
        throw new ConflictError(`Ya existe un rol con el nombre ${data.name}.`);
      }
    }

    return this.repository.update(id, data);
  }
}
