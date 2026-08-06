import { CORS_ORIGIN } from '@/infrastructure/config/env.config';

export const SOCKET_SETTINGS = {
  path: '/socket.io',
  cors: {
    origin: CORS_ORIGIN,
    credentials: true,
  },
} as const;

export const SOCKET_ROOMS = {
  orders: 'orders',
  users: 'users',
} as const;

export type SocketRoom = (typeof SOCKET_ROOMS)[keyof typeof SOCKET_ROOMS];

export const SOCKET_EVENTS = {
  orders: {
    pending: 'orders:pending',
    processing: 'orders:processing',
    shipped: 'orders:shipped',
    delivered: 'orders:delivered',
    cancelled: 'orders:cancelled',
  },
  users: {
    sessionStarted: 'users:session-started',
    sessionEnded: 'users:session-ended',
  },
} as const;

export type OrderSocketEventName = (typeof SOCKET_EVENTS.orders)[keyof typeof SOCKET_EVENTS.orders];
export type UserSocketEventName = (typeof SOCKET_EVENTS.users)[keyof typeof SOCKET_EVENTS.users];
