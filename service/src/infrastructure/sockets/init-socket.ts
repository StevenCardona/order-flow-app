import type { Server as HttpServer } from 'http';
import { Server } from 'socket.io';
import { socketAuth, type AuthenticatedSocket } from './auth/socket-auth';
import { setSocketServer } from './emit/get-io';
import { SOCKET_ROOMS, SOCKET_SETTINGS } from './settings/socket.settings';
import { UserRoleName } from '@/domain/auth/roles/role.constants';

export function initSocket(httpServer: HttpServer): Server {
  const io = new Server(httpServer, {
    path: SOCKET_SETTINGS.path,
    cors: SOCKET_SETTINGS.cors,
  });

  setSocketServer(io);

  io.use(socketAuth);

  io.on('connection', (socket) => {
    const authenticated = socket as AuthenticatedSocket;
    const role = authenticated.data.role;

    if (role == UserRoleName.ADMIN) {
      void authenticated.join(SOCKET_ROOMS.orders);
      void authenticated.join(SOCKET_ROOMS.users);
    }

    if (role == UserRoleName.SELLER) {
      void authenticated.join(SOCKET_ROOMS.orders);
    }
  });

  return io;
}
