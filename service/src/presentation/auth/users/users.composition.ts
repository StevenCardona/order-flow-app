import { CreateUserUseCase } from '@/application/auth/users/create-user/create-user.usecase';
import { GetUserByIdUseCase } from '@/application/auth/users/get-user-by-id/get-user-by-id.usecase';
import { GetUsersListUseCase } from '@/application/auth/users/get-users-list/get-users-list.usecase';
import { GetUsersPaginatedUseCase } from '@/application/auth/users/get-users-paginated/get-users-paginated.usecase';
import { LoginUseCase } from '@/application/auth/users/login/login.usecase';
import { LogoutUseCase } from '@/application/auth/users/logout/logout.usecase';
import { UpdateUserUseCase } from '@/application/auth/users/update-user/update-user.usecase';
import { RoleRepository } from '@/persistence/repositories/auth/roles/role.repository';
import { UserRepository } from '@/persistence/repositories/auth/users/user.repository';
import { UsersController } from './users.controller';

const userRepository = new UserRepository();
const roleRepository = new RoleRepository();

const getUsersListUseCase = new GetUsersListUseCase(userRepository);
const getUsersPaginatedUseCase = new GetUsersPaginatedUseCase(userRepository);
const getUserByIdUseCase = new GetUserByIdUseCase(userRepository);
const createUserUseCase = new CreateUserUseCase(userRepository, roleRepository);
const updateUserUseCase = new UpdateUserUseCase(userRepository, roleRepository);
const loginUseCase = new LoginUseCase(userRepository);
const logoutUseCase = new LogoutUseCase(userRepository);

export const usersController = new UsersController(
  getUsersListUseCase,
  getUsersPaginatedUseCase,
  getUserByIdUseCase,
  createUserUseCase,
  updateUserUseCase,
  loginUseCase,
  logoutUseCase,
);
