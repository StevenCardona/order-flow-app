import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '../stores/authStore';

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

const baseURL = import.meta.env.VITE_API_URL;

// Cliente para endpoints que NO requieren token (login, registro, etc.)
export const publicClient: AxiosInstance = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
});

// Cliente para endpoints que SÍ requieren token
export const authClient: AxiosInstance = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
});

// Interceptor: agrega el token en cada request de authClient
authClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`);
  }
  return config;
});

// Interceptor: si el token expiró o es inválido, desloguea al usuario
authClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  },
);

function createApi(client: AxiosInstance) {
  return {
    get: async <T>(endpoint: string) => {
      const res = await client.get<ApiResponse<T>>(endpoint);
      return res.data.data;
    },
    post: async <T, B = unknown | null | undefined>(endpoint: string, body: B) => {
      const res = await client.post<ApiResponse<T>>(endpoint, body);
      return res.data.data;
    },
    put: async <T, B = unknown | null | undefined>(endpoint: string, body: B) => {
      const res = await client.put<ApiResponse<T>>(endpoint, body);
      return res.data.data;
    },
    patch: async <T, B = unknown | null | undefined>(endpoint: string, body: B) => {
      const res = await client.patch<ApiResponse<T>>(endpoint, body);
      return res.data.data;
    },
    delete: async <T>(endpoint: string) => {
      const res = await client.delete<ApiResponse<T>>(endpoint);
      return res.data.data;
    },
  };
}

export const publicApi = createApi(publicClient);
export const api = createApi(authClient); // requiere token
