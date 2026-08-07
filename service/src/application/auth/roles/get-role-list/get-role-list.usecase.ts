import { IRoleRepository } from '@/infrastructure/ports';
import type { Role } from '@/domain/auth/roles/role.entity';

export class GetRoleListUseCase {
  constructor(private readonly repository: IRoleRepository) {}

  /**
   * Lists roles, optionally restricted to active ones.
   * @param activeOnly - When true, returns only active roles.
   * @returns Roles with audit includes.
   */
  async execute(activeOnly = false): Promise<Role[]> {
    return this.repository.getAll(activeOnly);
  }
}
