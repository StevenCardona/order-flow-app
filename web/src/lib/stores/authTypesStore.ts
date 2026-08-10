import { type StateStorage } from 'zustand/middleware';

export interface AuthenticateUser {
  token: string;
  id: string;
  username: string;
  email: string;
  fullName: string;
  roleId: string;
  roleName: string;
  mustChangePassword: boolean;
}

export type StorageMode = 'local' | 'session';

export const STORAGE_MODE_KEY = 'auth-storage-mode';

export function getStorageMode(): StorageMode {
  // el flag de "dónde persistir" siempre vive en localStorage,
  // así sobrevive aunque cerremos la pestaña
  const mode = localStorage.getItem(STORAGE_MODE_KEY);
  return mode === 'local' ? 'local' : 'session'; // default: session
}
export function resolveStorage(): Storage {
  return getStorageMode() === 'local' ? localStorage : sessionStorage;
}

// Storage "dinámico": decide en runtime a qué backend leer/escribir
export const dynamicStorage: StateStorage = {
  getItem: (name) => resolveStorage().getItem(name),
  setItem: (name, value) => resolveStorage().setItem(name, value),
  removeItem: (name) => resolveStorage().removeItem(name),
};
