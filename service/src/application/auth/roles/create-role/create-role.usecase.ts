import { IRoleRepository } from '@/infrastructure/ports';
import type { Role } from '@/domain/auth/roles/role.entity';
import { ConflictError } from '@/infrastructure/errors';
import { CreateRoleDTO } from './create-role.model';

export class CreateRoleUseCase {
  constructor(private readonly repository: IRoleRepository) {}

  /**
   * Creates a role after validating name uniqueness.
   * @param data - Incoming create-role payload from the API.
   * @returns Persisted role with audit includes.
   */
  async execute(data: CreateRoleDTO): Promise<Role> {
    // Ensure the role name is not already taken.
    const existingRole = await this.repository.getByName(data.name);

    if (existingRole) {
      throw new ConflictError(`Ya existe un rol con el nombre ${data.name}.`);
    }

    // Persist the new role.
    return this.repository.create({
      description: data.description,
      name: data.name,
      createdBy: data.createdBy,
    });
  }
}
