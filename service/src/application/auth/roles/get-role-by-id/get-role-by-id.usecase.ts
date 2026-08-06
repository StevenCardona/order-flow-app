import { IRoleRepository } from '@/persistence/types/interfaces/auth/irole.repository';
import { NotFoundError } from '@/infrastructure/errors/app-errors';
import { toRoleResponse } from '../shared/role.mapper';
import { RoleResponseDTO } from '../shared/role.response';

export class GetRoleByIdUseCase {
  constructor(private readonly repository: IRoleRepository) {}

  /**
   * Retrieves a single role by id.
   * @param id - Identifier of the role to load.
   * @returns Mapped role response DTO for the controller.
   */
  async execute(id: string): Promise<RoleResponseDTO> {
    // Load the role by id.
    const role = await this.repository.getById(id);

    if (!role) {
      throw new NotFoundError('No se encontró el rol.');
    }

    // Map the entity to the API response DTO.
    return toRoleResponse(role);
  }
}
