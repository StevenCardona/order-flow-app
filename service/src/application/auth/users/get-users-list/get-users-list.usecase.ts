import { IUserRepository } from '@/persistence/types/interfaces/auth/iuser.repository';
import { UserResponseDTO } from '../shared/user.response';
import { toUserResponse } from '../shared/user.mapper';

export class GetUsersListUseCase {
  constructor(private readonly repository: IUserRepository) {}

  /**
   * Lists users, optionally restricted to active ones.
   * @param activeOnly - When true, returns only active users.
   * @returns Mapped user response DTOs for the controller.
   */
  async execute(activeOnly = false): Promise<UserResponseDTO[]> {
    // Load users from the repository.
    const users = await this.repository.getAll(activeOnly);
    // Map each entity to the API response DTO.
    return users.map(toUserResponse);
  }
}
