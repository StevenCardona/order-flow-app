import { CreateRoleDTO } from '@/application/auth/roles/create-role/create-role.model';
import { UpdateRoleDTO } from '@/application/auth/roles/update-role/update-role.model';
import type { Role } from '@/domain/auth/roles/role.entity';

export interface IRoleRepository {
  create(data: CreateRoleDTO): Promise<Role>;
  update(id: string, data: UpdateRoleDTO): Promise<Role>;

  getById(id: string): Promise<Role | null>;
  getByName(name: string): Promise<Role | null>;
  getAll(activeOnly?: boolean): Promise<Role[]>;
}
