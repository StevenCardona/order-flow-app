import { AuthenticateUser } from './authenticate-user.model';
import { LoginUserDTO } from './login.model';
import { UnauthorizedError } from '@/infrastructure/errors/app-errors';
import { HashService } from '@/infrastructure/services/hash.service';
import { JwtService } from '@/infrastructure/services/jwt.service';
import { IUserRepository } from '@/persistence/types/interfaces/auth/iuser.repository';

export class LoginUseCase {
  constructor(private readonly repository: IUserRepository) {}

  /**
   * Authenticates a user by email and password, returning a JWT and profile payload.
   * @param data - Incoming login credentials from the API.
   * @returns Authenticated user payload including JWT token.
   */
  async execute(data: LoginUserDTO): Promise<AuthenticateUser> {
    // Load the user by email.
    const user = await this.repository.getByEmail(data.email);

    // Reject missing or inactive users with a generic unauthorized error.
    if (!user || !user.isActive) {
      throw new UnauthorizedError('Credenciales inválidas.');
    }

    // Validate the provided password against the stored hash.
    const isPasswordValid = await HashService.compare(data.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedError('Credenciales inválidas.');
    }

    // Issue a JWT with the authenticated user's claims.
    const token = JwtService.sign({
      sub: user.id,
      email: user.email,
      username: user.username,
      role: user.role.name,
    });

    // Map auth result fields for the API response.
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
