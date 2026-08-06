import { IRoleRepository } from '@/persistence/types/interfaces/auth/irole.repository';
import { ConflictError } from '@/infrastructure/errors/app-errors';
import { toRoleResponse } from '../shared/role.mapper';
import { RoleResponseDTO } from '../shared/role.response';
import { CreateRoleDTO } from './create-role.model';

export class CreateRoleUseCase {
  constructor(private readonly repository: IRoleRepository) {}

  async execute(data: CreateRoleDTO): Promise<RoleResponseDTO> {
    const existingRole = await this.repository.getByName(data.name);

    if (existingRole) {
      throw new ConflictError(`Ya existe un rol con el nombre ${data.name}.`);
    }

    const role = await this.repository.create({
      description: data.description,
      name: data.name,
      createdBy: data.createdBy,
    });

    return toRoleResponse(role);
  }
}
