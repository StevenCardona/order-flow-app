import { IRoleRepository } from '@/persistence/types/interfaces/auth/irole.repository';
import { toRoleResponse } from '../shared/role.mapper';
import { RoleResponseDTO } from '../shared/role.response';

export class GetRoleListUseCase {
  constructor(private readonly repository: IRoleRepository) {}

  async execute(): Promise<RoleResponseDTO[]> {
    const roles = await this.repository.getAll(true);
    return roles.map(toRoleResponse);
  }
}
