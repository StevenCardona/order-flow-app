import { ConflictError, ForbiddenError, NotFoundError } from '@/infrastructure/errors/app-errors';
import { IRoleRepository } from '@/persistence/types/interfaces/auth/irole.repository';
import { toRoleResponse } from '../shared/role.mapper';
import { RoleResponseDTO } from '../shared/role.response';
import { UpdateRoleDTO } from './update-role.model';

export class UpdateRoleUseCase {
  constructor(private readonly repository: IRoleRepository) {}

  async execute(id: string, data: UpdateRoleDTO): Promise<RoleResponseDTO> {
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

    const role = await this.repository.update(id, data);
    return toRoleResponse(role);
  }
}
