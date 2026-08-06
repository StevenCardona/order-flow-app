import { AuthenticateUser } from './authenticate-user.model';
import { LoginUserDTO } from './login.model';
import { UnauthorizedError } from '@/infrastructure/errors/app-errors';
import { HashService } from '@/infrastructure/services/hash.service';
import { JwtService } from '@/infrastructure/services/jwt.service';
import { IUserRepository } from '@/persistence/types/interfaces/auth/iuser.repository';

export class LoginUseCase {
  constructor(private readonly repository: IUserRepository) {}

  async execute(data: LoginUserDTO): Promise<AuthenticateUser> {
    const user = await this.repository.getByEmail(data.email);

    if (!user || !user.isActive) {
      throw new UnauthorizedError('Credenciales inválidas.');
    }

    const isPasswordValid = await HashService.compare(data.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedError('Credenciales inválidas.');
    }

    const token = JwtService.sign({
      sub: user.id,
      email: user.email,
      username: user.username,
      role: user.role.name,
    });

    return {
      token,
      id: user.id,
      username: user.username,
      email: user.email,
      fullName: user.fullName,
      roleId: user.roleId,
      roleName: user.role.name,
      mustChangePassword: user.mustChangePassword,
    };
  }
}
