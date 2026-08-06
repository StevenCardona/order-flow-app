import type {
  UserSessionEndedPayload,
  UserSessionStartedPayload,
} from '../payload/user.payload';
import { SOCKET_EVENTS, SOCKET_ROOMS } from '../settings/socket.settings';
import { getSocketServer } from './get-io';

function emitToUsersPanel(event: string, payload: UserSessionStartedPayload | UserSessionEndedPayload): void {
  getSocketServer().to(SOCKET_ROOMS.users).emit(event, payload);
}

export function emitUserSessionStarted(payload: UserSessionStartedPayload): void {
  emitToUsersPanel(SOCKET_EVENTS.users.sessionStarted, payload);
}

export function emitUserSessionEnded(payload: UserSessionEndedPayload): void {
  emitToUsersPanel(SOCKET_EVENTS.users.sessionEnded, payload);
}
