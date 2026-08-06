import { notifySellerSessionEnded } from '../shared/user-session.events';
import { NotFoundError } from '@/infrastructure/errors/app-errors';
import { IUserRepository } from '@/persistence/types/interfaces/auth/iuser.repository';

export class LogoutUseCase {
  constructor(private readonly repository: IUserRepository) {}

  /**
   * Ends the authenticated user's portal session and notifies admins when a seller leaves.
   * @param userId - Authenticated user id from the JWT `sub` claim.
   */
  async execute(userId: string): Promise<void> {
    const user = await this.repository.getById(userId);

    if (!user) {
      throw new NotFoundError('Usuario no encontrado.');
    }

    const sessionEndedAt = new Date();
    await this.repository.markSessionEnded(user.id, sessionEndedAt);
    notifySellerSessionEnded(user, sessionEndedAt);
  }
}
