import { NextFunction, Request, Response } from 'express';
import { CreateUserUseCase } from '@/application/auth/users/create-user/create-user.usecase';
import { GetUserByIdUseCase } from '@/application/auth/users/get-user-by-id/get-user-by-id.usecase';
import { GetUsersListUseCase } from '@/application/auth/users/get-users-list/get-users-list.usecase';
import { GetUsersPaginatedRequest } from '@/application/auth/users/get-users-paginated/get-users-paginated.model';
import { GetUsersPaginatedUseCase } from '@/application/auth/users/get-users-paginated/get-users-paginated.usecase';
import { LoginUseCase } from '@/application/auth/users/login/login.usecase';
import { LogoutUseCase } from '@/application/auth/users/logout/logout.usecase';
import { UpdateUserUseCase } from '@/application/auth/users/update-user/update-user.usecase';
import { UpdateUserDTO } from '@/application/auth/users/update-user/update-user.model';
import { parseOptionalBoolean, parsePositiveInt } from '@/infrastructure/utils';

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
      const activeOnly = parseOptionalBoolean(req.query.isActive) === true;
      const result = await this.getUsersListUseCase.execute(activeOnly);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getUsersPaginated = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const isActive = parseOptionalBoolean(req.query.isActive);
      const mustChangePassword = parseOptionalBoolean(req.query.mustChangePassword);

      const request: GetUsersPaginatedRequest = {
        page: parsePositiveInt(req.query.page, 1),
        pageSize: parsePositiveInt(req.query.pageSize, 10),
        order: req.query.order === 'asc' || req.query.order === 'desc' ? req.query.order : undefined,
        orderBy: typeof req.query.orderBy === 'string' ? req.query.orderBy : undefined,
        searchTerm: typeof req.query.searchTerm === 'string' ? req.query.searchTerm : undefined,
      };

      if (isActive !== undefined || mustChangePassword !== undefined) {
        request.filters = {};
        if (isActive !== undefined) {
          request.filters.isActive = isActive;
        }
        if (mustChangePassword !== undefined) {
          request.filters.mustChangePassword = mustChangePassword;
        }
      }

      const result = await this.getUsersPaginatedUseCase.execute(request);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getUserById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
      const result = await this.getUserByIdUseCase.execute(id);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  createUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.createUserUseCase.execute({
        username: req.body.username,
        email: req.body.email,
        document: req.body.document,
        fullName: req.body.fullName,
        cellphone: req.body.cellphone ?? null,
        roleId: req.body.roleId,
        createdBy: req.user?.sub ?? null,
      });
      return res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  updateUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
      const payload: UpdateUserDTO = {
        updatedBy: req.user?.sub ?? null,
      };

      if (req.body.fullName !== undefined) {
        payload.fullName = req.body.fullName;
      }
      if (req.body.cellphone !== undefined) {
        payload.cellphone = req.body.cellphone ?? null;
      }
      if (req.body.roleId !== undefined) {
        payload.roleId = req.body.roleId;
      }
      if (req.body.isActive !== undefined) {
        payload.isActive = req.body.isActive;
      }
      if (req.body.mustChangePassword !== undefined) {
        payload.mustChangePassword = req.body.mustChangePassword;
      }

      const result = await this.updateUserUseCase.execute(id, payload);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.loginUseCase.execute({
        email: req.body.email,
        password: req.body.password,
      });
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  logout = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.logoutUseCase.execute(req.user!.sub);
      return res.status(200).json({ success: true, message: 'Sesión finalizada.' });
    } catch (error) {
      next(error);
    }
  };
}
