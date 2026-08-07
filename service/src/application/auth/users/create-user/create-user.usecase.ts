import { ConflictError, NotFoundError } from '@/infrastructure/errors';
import { HashService } from '@/infrastructure/auth';
import type { User } from '@/domain/auth/users/user.entity';
import { IRoleRepository, IUserRepository } from '@/infrastructure/ports';
import { CreateUserDTO } from './create-user.model';

export class CreateUserUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly roleRepository: IRoleRepository,
  ) {}

  /**
   * Creates a user after validating role existence and uniqueness constraints.
   * @param data - Incoming create-user payload from the API.
   * @returns Persisted user with includes.
   */
  async execute(data: CreateUserDTO): Promise<User> {
    // Load the role that will be assigned to the new user.
    const role = await this.roleRepository.getById(data.roleId);
    if (!role) {
      throw new NotFoundError('No se encontrÃ³ el rol.');
    }

    // Ensure email is not already registered.
    const existingEmail = await this.userRepository.getByEmail(data.email);
    if (existingEmail) {
      throw new ConflictError('El email ya estÃ¡ en uso.');
    }

    // Ensure username is not already taken.
    const existingUsername = await this.userRepository.getByUsername(data.username);
    if (existingUsername) {
      throw new ConflictError('El nombre de usuario ya estÃ¡ en uso.');
    }

    // Ensure document is not already registered.
    const existingDocument = await this.userRepository.getByDocument(data.document);
    if (existingDocument) {
      throw new ConflictError('El documento ya estÃ¡ en uso.');
    }

    // Hash the document as the initial password (user must change it later).
    const passwordHash = await HashService.hash(data.document);

    // Persist the user with mustChangePassword enabled.
    return this.userRepository.create({
      username: data.username,
      email: data.email,
      document: data.document,
      fullName: data.fullName,
      cellphone: data.cellphone,
      roleId: data.roleId,
      createdBy: data.createdBy,
      passwordHash,
      mustChangePassword: true,
    });
  }
}
