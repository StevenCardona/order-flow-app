import {
  emitUserSessionEnded,
  emitUserSessionStarted,
} from '@/infrastructure/sockets';
import { UserRoleName } from '@/domain/auth/roles/role.constants';
import type { User } from '@/domain/auth/users/user.entity';

/**
 * Notifies the admin users room that a seller started a portal session.
 * No-op for non-seller roles.
 */
export function notifySellerSessionStarted(user: User, at: Date): void {
  const roleName = user.role?.name;
  if (roleName !== UserRoleName.SELLER) {
    return;
  }

  emitUserSessionStarted({
    userId: user.id,
    username: user.username,
    fullName: user.fullName,
    role: roleName,
    sessionStartedAt: at.toISOString(),
  });
}

/**
 * Notifies the admin users room that a seller ended a portal session.
 * No-op for non-seller roles.
 */
export function notifySellerSessionEnded(user: User, at: Date): void {
  const roleName = user.role?.name;
  if (roleName !== UserRoleName.SELLER) {
    return;
  }

  emitUserSessionEnded({
    userId: user.id,
    username: user.username,
    fullName: user.fullName,
    role: roleName,
    sessionEndedAt: at.toISOString(),
  });
}
