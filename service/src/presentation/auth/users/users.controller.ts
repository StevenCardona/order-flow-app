import { NextFunction, Request, Response } from 'express';
import { CreateUserUseCase } from '@/application/auth/users/create-user/create-user.usecase';
import { GetUserByIdUseCase } from '@/application/auth/users/get-user-by-id/get-user-by-id.usecase';
import { GetUsersListUseCase } from '@/application/auth/users/get-users-list/get-users-list.usecase';
import { GetUsersPaginatedUseCase } from '@/application/auth/users/get-users-paginated/get-users-paginated.usecase';
import { LoginUseCase } from '@/application/auth/users/login/login.usecase';
import { LogoutUseCase } from '@/application/auth/users/logout/logout.usecase';
import { UpdateUserUseCase } from '@/application/auth/users/update-user/update-user.usecase';
import { toUserResponse } from './output/user.mapper';
import { createUserRequest } from './request/create-user.request';
import { getUserByIdRequest } from './request/get-user-by-id.request';
import { getUsersListRequest } from './request/get-users-list.request';
import { getUsersPaginatedRequest } from './request/get-users-paginated.request';
import { loginRequest } from './request/login.request';
import { logoutRequest } from './request/logout.request';
import { updateUserRequest } from './request/update-user.request';

export class UsersController {
  constructor(
    private readonly getUsersListUseCase: GetUsersListUseCase,
    private readonly getUsersPaginatedUseCase: GetUsersPaginatedUseCase,
    private readonly getUserByIdUseCase: GetUserByIdUseCase,
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly updateUserUseCase: UpdateUserUseCase,
    private readonly loginUseCase: LoginUseCase,
    private readonly logoutUseCase: LogoutUseCase,
  ) {}

  getUsersList = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const activeOnly = getUsersListRequest(req);
      const result = await this.getUsersListUseCase.execute(activeOnly);
      const data = result.map(toUserResponse);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getUsersPaginated = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = getUsersPaginatedRequest(req);
      const result = await this.getUsersPaginatedUseCase.execute(request);
      const data = { ...result, data: result.data.map(toUserResponse) };
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getUserById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = getUserByIdRequest(req);
      const result = await this.getUserByIdUseCase.execute(id);
      const data = toUserResponse(result);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  createUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = createUserRequest(req);
      const result = await this.createUserUseCase.execute(request);
      const data = toUserResponse(result);
      return res.status(201).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  updateUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id, payload } = updateUserRequest(req);
      const result = await this.updateUserUseCase.execute(id, payload);
      const data = toUserResponse(result);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = loginRequest(req);
      const data = await this.loginUseCase.execute(request);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  logout = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = logoutRequest(req);
      await this.logoutUseCase.execute(userId);
      const message = 'Sesión finalizada.';
      return res.status(200).json({ success: true, message });
    } catch (error) {
      next(error);
    }
  };
}
