import {
  emitUserSessionEnded,
  emitUserSessionStarted,
} from '@/infrastructure/sockets';
import { UserRoleName } from '@/persistence/types/constants';
import type { UserWithInclude } from '@/persistence/repositories/auth/users/user.include';

/**
 * Notifies the admin users room that a seller started a portal session.
 * No-op for non-seller roles.
 */
export function notifySellerSessionStarted(user: UserWithInclude, at: Date): void {
  if (user.role.name !== UserRoleName.SELLER) {
    return;
  }

  emitUserSessionStarted({
    userId: user.id,
    username: user.username,
    fullName: user.fullName,
    role: user.role.name,
    sessionStartedAt: at.toISOString(),
  });
}

/**
 * Notifies the admin users room that a seller ended a portal session.
 * No-op for non-seller roles.
 */
export function notifySellerSessionEnded(user: UserWithInclude, at: Date): void {
  if (user.role.name !== UserRoleName.SELLER) {
    return;
  }

  emitUserSessionEnded({
    userId: user.id,
    username: user.username,
    fullName: user.fullName,
    role: user.role.name,
    sessionEndedAt: at.toISOString(),
  });
}
