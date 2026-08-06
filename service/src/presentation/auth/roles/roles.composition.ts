import { CreateRoleUseCase } from '@/application/auth/roles/create-role/create-role.usecase';
import { GetRoleByIdUseCase } from '@/application/auth/roles/get-role-by-id/get-role-by-id.usecase';
import { GetRoleListUseCase } from '@/application/auth/roles/get-role-list/get-role-list.usecase';
import { UpdateRoleUseCase } from '@/application/auth/roles/update-role/update-role.usecase';
import { RoleRepository } from '@/persistence/repositories/auth/roles/role.repository';
import { RoleController } from './roles.controller';

const roleRepository = new RoleRepository();

const getRoleListUseCase = new GetRoleListUseCase(roleRepository);
const getRoleByIdUseCase = new GetRoleByIdUseCase(roleRepository);
const createRoleUseCase = new CreateRoleUseCase(roleRepository);
const updateRoleUseCase = new UpdateRoleUseCase(roleRepository);

export const rolesController = new RoleController(
  getRoleListUseCase,
  getRoleByIdUseCase,
  createRoleUseCase,
  updateRoleUseCase,
);
