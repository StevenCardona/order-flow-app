import { NotFoundError } from '@/infrastructure/errors';
import type { User } from '@/domain/auth/users/user.entity';
import { IUserRepository } from '@/infrastructure/ports';

export class GetUserByIdUseCase {
  constructor(private readonly repository: IUserRepository) {}

  /**
   * Retrieves a single user by id.
   * @param id - Identifier of the user to load.
   * @returns User with includes.
   */
  async execute(id: string): Promise<User> {
    // Load the user by id.
    const user = await this.repository.getById(id);

    if (!user) {
      throw new NotFoundError('No se encontró el usuario.');
    }

    return user;
  }
}
