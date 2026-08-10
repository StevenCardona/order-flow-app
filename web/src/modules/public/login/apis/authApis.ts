import { publicApi } from '@/lib/apis/api';
import type { LoginRequest } from '../types/authRequest';
import type { AuthenticateUser } from '@/lib/stores/authTypesStore';

const BASE_API = '/api/v1/auth';

export const AuthAPIS = {
  login: (body: LoginRequest) => publicApi.post<AuthenticateUser>(`${BASE_API}/login`, body),
  logout: () => publicApi.post<AuthenticateUser>(`${BASE_API}/logout`, {}),
};
