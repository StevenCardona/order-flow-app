import { IRoleRepository } from '@/persistence/types/interfaces/auth/irole.repository';
import { ConflictError } from '@/infrastructure/errors/app-errors';
import { toRoleResponse } from '../shared/role.mapper';
import { RoleResponseDTO } from '../shared/role.response';
import { CreateRoleDTO } from './create-role.model';

export class CreateRoleUseCase {
  constructor(private readonly repository: IRoleRepository) {}

  /**
   * Creates a role after validating name uniqueness.
   * @param data - Incoming create-role payload from the API.
   * @returns Mapped role response DTO for the controller.
   */
  async execute(data: CreateRoleDTO): Promise<RoleResponseDTO> {
    // Ensure the role name is not already taken.
    const existingRole = await this.repository.getByName(data.name);

    if (existingRole) {
      throw new ConflictError(`Ya existe un rol con el nombre ${data.name}.`);
    }

    // Persist the new role.
    const role = await this.repository.create({
      description: data.description,
      name: data.name,
      createdBy: data.createdBy,
    });

    // Map the persisted entity to the API response DTO.
    return toRoleResponse(role);
  }
}
