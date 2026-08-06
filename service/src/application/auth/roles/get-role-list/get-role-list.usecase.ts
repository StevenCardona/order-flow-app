import { IRoleRepository } from '@/persistence/types/interfaces/auth/irole.repository';
import { toRoleResponse } from '../shared/role.mapper';
import { RoleResponseDTO } from '../shared/role.response';

export class GetRoleListUseCase {
  constructor(private readonly repository: IRoleRepository) {}

  /**
   * Lists roles, optionally restricted to active ones.
   * @param activeOnly - When true, returns only active roles.
   * @returns Mapped role response DTOs for the controller.
   */
  async execute(activeOnly = false): Promise<RoleResponseDTO[]> {
    // Load roles from the repository.
    const roles = await this.repository.getAll(activeOnly);
    // Map each entity to the API response DTO.
    return roles.map(toRoleResponse);
  }
}
