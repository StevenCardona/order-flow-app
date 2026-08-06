import { ConflictError, NotFoundError } from '@/infrastructure/errors/app-errors';
import { HashService } from '@/infrastructure/services/hash.service';
import { IRoleRepository } from '@/persistence/types/interfaces/auth/irole.repository';
import { IUserRepository } from '@/persistence/types/interfaces/auth/iuser.repository';
import { toUserResponse } from '../shared/user.mapper';
import { UserResponseDTO } from '../shared/user.response';
import { CreateUserDTO } from './create-user.model';

export class CreateUserUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly roleRepository: IRoleRepository,
  ) {}

  async execute(data: CreateUserDTO): Promise<UserResponseDTO> {
    const role = await this.roleRepository.getById(data.roleId);
    if (!role) {
      throw new NotFoundError('No se encontró el rol.');
    }

    const existingEmail = await this.userRepository.getByEmail(data.email);
    if (existingEmail) {
      throw new ConflictError('El email ya está en uso.');
    }

    const existingUsername = await this.userRepository.getByUsername(data.username);
    if (existingUsername) {
      throw new ConflictError('El nombre de usuario ya está en uso.');
    }

    const existingDocument = await this.userRepository.getByDocument(data.document);
    if (existingDocument) {
      throw new ConflictError('El documento ya está en uso.');
    }

    const passwordHash = await HashService.hash(data.document);

    const user = await this.userRepository.create({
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

    return toUserResponse(user);
  }
}
