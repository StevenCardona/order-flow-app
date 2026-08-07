import type { User } from '@/domain/auth/users/user.entity';
import { IUserRepository } from '@/infrastructure/ports';

export class GetUsersListUseCase {
  constructor(private readonly repository: IUserRepository) {}

  /**
   * Lists users, optionally restricted to active ones.
   * @param activeOnly - When true, returns only active users.
   * @returns Users with includes.
   */
  async execute(activeOnly = false): Promise<User[]> {
    return this.repository.getAll(activeOnly);
  }
}
