import { IUserRepository } from '@/persistence/types/interfaces/auth/iuser.repository';
import { UserResponseDTO } from '../shared/user.response';
import { toUserResponse } from '../shared/user.mapper';

export class GetUsersListUseCase {
  constructor(private readonly repository: IUserRepository) {}

  async execute(activeOnly = false): Promise<UserResponseDTO[]> {
    const users = await this.repository.getAll(activeOnly);
    return users.map(toUserResponse);
  }
}
