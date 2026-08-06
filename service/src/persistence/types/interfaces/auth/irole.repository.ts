import { CreateRoleDTO } from '@/application/auth/roles/create-role/create-role.model';
import { UpdateRoleDTO } from '@/application/auth/roles/update-role/update-role.model';
import { RoleWithAudit } from '@/persistence/repositories/auth/roles/role.include';

export interface IRoleRepository {
  create(data: CreateRoleDTO): Promise<RoleWithAudit>;
  update(id: string, data: UpdateRoleDTO): Promise<RoleWithAudit>;

  getById(id: string): Promise<RoleWithAudit | null>;
  getByName(name: string): Promise<RoleWithAudit | null>;
  getAll(activeOnly?: boolean): Promise<RoleWithAudit[]>;
}
