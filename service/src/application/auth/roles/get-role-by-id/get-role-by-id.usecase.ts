import { IRoleRepository } from '@/infrastructure/ports';
import type { Role } from '@/domain/auth/roles/role.entity';
import { NotFoundError } from '@/infrastructure/errors';

export class GetRoleByIdUseCase {
  constructor(private readonly repository: IRoleRepository) {}

  /**
   * Retrieves a single role by id.
   * @param id - Identifier of the role to load.
   * @returns Role with audit includes.
   */
  async execute(id: string): Promise<Role> {
    const role = await this.repository.getById(id);

    if (!role) {
      throw new NotFoundError('No se encontró el rol.');
    }

    return role;
  }
}
