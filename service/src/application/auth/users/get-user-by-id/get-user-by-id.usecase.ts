import { NotFoundError } from '@/infrastructure/errors/app-errors';
import { IUserRepository } from '@/persistence/types/interfaces/auth/iuser.repository';
import { toUserResponse } from '../shared/user.mapper';
import { UserResponseDTO } from '../shared/user.response';

export class GetUserByIdUseCase {
  constructor(private readonly repository: IUserRepository) {}

  /**
   * Retrieves a single user by id.
   * @param id - Identifier of the user to load.
   * @returns Mapped user response DTO for the controller.
   */
  async execute(id: string): Promise<UserResponseDTO> {
    // Load the user by id.
    const user = await this.repository.getById(id);

    if (!user) {
      throw new NotFoundError('No se encontró el usuario.');
    }

    // Map the entity to the API response DTO.
    return toUserResponse(user);
  }
}
