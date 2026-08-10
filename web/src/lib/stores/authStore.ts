import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import {
  dynamicStorage,
  getStorageMode,
  STORAGE_MODE_KEY,
  type AuthenticateUser,
  type StorageMode,
} from './authTypesStore';

interface AuthState {
  user: AuthenticateUser | null;
  token: string | null;
  isAuthenticated: boolean;
  /** rememberMe = true -> localStorage (persiste entre sesiones del navegador)
   *  rememberMe = false (default) -> sessionStorage (se borra al cerrar la pestaña) */
  login: (user: AuthenticateUser, rememberMe?: boolean) => void;
  logout: () => void;
  setUser: (user: AuthenticateUser) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: (user, rememberMe = false) => {
        const newMode: StorageMode = rememberMe ? 'local' : 'session';
        const prevMode = getStorageMode();

        // si cambia el modo, limpiamos el rastro que haya quedado en el otro storage
        if (prevMode !== newMode) {
          (prevMode === 'local' ? localStorage : sessionStorage).removeItem('auth-storage');
        }
        localStorage.setItem(STORAGE_MODE_KEY, newMode);

        set({ user, token: user.token, isAuthenticated: true });
      },

      logout: () => {
        set({ user: null, token: null, isAuthenticated: false });
        // limpiamos ambos storages por las dudas
        localStorage.removeItem('auth-storage');
        sessionStorage.removeItem('auth-storage');
        localStorage.removeItem(STORAGE_MODE_KEY);
      },

      setUser: (user) => set({ user, token: user.token }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => dynamicStorage),
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
