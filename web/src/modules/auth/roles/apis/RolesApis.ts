import { api } from '@/lib/apis/api';
import type { CreateRoleDTO, Role, UpdateRoleDTO } from '../types/Roles';

const BASE_API = '/api/v1/auth';

export const ROLES_APIS = {
  getAll: (onlyActive: boolean) => api.get<Role[]>(`${BASE_API}/roles?isActive=${onlyActive}`),
  get: (roleId: string) => api.get<Role | null>(`${BASE_API}/roles/${roleId}`),
  update: (roleId: string, role: UpdateRoleDTO) =>
    api.patch<Role | null>(`${BASE_API}/roles/${roleId}`, role),
  create: (role: CreateRoleDTO) => api.post<Role>(`${BASE_API}/roles`, role),
};
