import { IRoleRepository } from '@/persistence/types/interfaces/auth/irole.repository';
import { ConflictError, ForbiddenError, NotFoundError } from '@/infrastructure/errors/app-errors';
import { toRoleResponse } from '../shared/role.mapper';
import { RoleResponseDTO } from '../shared/role.response';
import { UpdateRoleDTO } from './update-role.model';

export class UpdateRoleUseCase {
  constructor(private readonly repository: IRoleRepository) {}

  async execute(id: string, data: UpdateRoleDTO): Promise<RoleResponseDTO> {
    const existingRole = await this.repository.getById(id);

    if (!existingRole) {
      throw new NotFoundError(`Role with id ${id} not found.`);
    }

    if (existingRole.isSystemRole) {
      throw new ForbiddenError('System roles cannot be modified.');
    }

    if (data.name !== existingRole.name) {
      const roleWithSameName = await this.repository.getByName(data.name);
      if (roleWithSameName && roleWithSameName.id !== id) {
        throw new ConflictError(`Role with name ${data.name} already exists.`);
      }
    }

    const role = await this.repository.update(id, {
      name: data.name,
      description: data.description,
      isActive: data.isActive,
      updatedBy: data.updatedBy,
    });

    return toRoleResponse(role);
  }
}
