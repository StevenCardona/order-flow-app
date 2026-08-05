import { IRoleRepository } from '@/persistence/types/interfaces/auth/irole.repository';
import { NotFoundError } from '@/infrastructure/errors/app-errors';
import { toRoleResponse } from '../shared/role.mapper';
import { RoleResponseDTO } from '../shared/role.response';

export class GetRoleByIdUseCase {
  constructor(private readonly repository: IRoleRepository) {}

  async execute(id: string): Promise<RoleResponseDTO> {
    const role = await this.repository.getById(id);

    if (!role) {
      throw new NotFoundError(`Role with id ${id} not found.`);
    }

    return toRoleResponse(role);
  }
}
