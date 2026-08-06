import { NotFoundError } from '@/infrastructure/errors/app-errors';
import { IUserRepository } from '@/persistence/types/interfaces/auth/iuser.repository';
import { toUserResponse } from '../shared/user.mapper';
import { UserResponseDTO } from '../shared/user.response';

export class GetUserByIdUseCase {
  constructor(private readonly repository: IUserRepository) {}

  async execute(id: string): Promise<UserResponseDTO> {
    const user = await this.repository.getById(id);

    if (!user) {
      throw new NotFoundError('No se encontró el usuario.');
    }

    return toUserResponse(user);
  }
}
