import { api } from '@/lib/apis/api';
import { buildPaginationQuery, type PaginationParams } from '@/lib/pagination';
import type { CreateUserDTO, UpdateUserDTO, User } from '../types/Users';
import type { UserPaginated, UsersListFilters } from '../types/UserPaginated';

const BASE_API = '/api/v1/auth';

export const USERS_APIS = {
  getPaginated: (params: PaginationParams<UsersListFilters>) =>
    api.get<UserPaginated>(`${BASE_API}/users/paginated?${buildPaginationQuery(params)}`),

  getAll: (onlyActive: boolean) => api.get<User[]>(`${BASE_API}/users?isActive=${onlyActive}`),
  get: (userId: string) => api.get<User | null>(`${BASE_API}/users/${userId}`),
  update: (userId: string, user: UpdateUserDTO) =>
    api.patch<User | null>(`${BASE_API}/users/${userId}`, user),
  create: (user: CreateUserDTO) => api.post<User>(`${BASE_API}/users`, user),
};
