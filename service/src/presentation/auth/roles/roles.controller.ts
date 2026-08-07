import { Request, Response, NextFunction } from 'express';
import { GetRoleListUseCase } from '@/application/auth/roles/get-role-list/get-role-list.usecase';
import { GetRoleByIdUseCase } from '@/application/auth/roles/get-role-by-id/get-role-by-id.usecase';
import { CreateRoleUseCase } from '@/application/auth/roles/create-role/create-role.usecase';
import { UpdateRoleUseCase } from '@/application/auth/roles/update-role/update-role.usecase';
import { toRoleResponse } from './output/role.mapper';
import { createRoleRequest } from './request/create-role.request';
import { getRoleByIdRequest } from './request/get-role-by-id.request';
import { getRolesListRequest } from './request/get-roles-list.request';
import { updateRoleRequest } from './request/update-role.request';

export class RoleController {
  constructor(
    private readonly getRoleListUseCase: GetRoleListUseCase,
    private readonly getRoleByIdUseCase: GetRoleByIdUseCase,
    private readonly createRoleUseCase: CreateRoleUseCase,
    private readonly updateRoleUseCase: UpdateRoleUseCase,
  ) {}

  getRolesList = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const activeOnly = getRolesListRequest(req);
      const result = await this.getRoleListUseCase.execute(activeOnly);
      const data = result.map(toRoleResponse);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getRoleById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = getRoleByIdRequest(req);
      const result = await this.getRoleByIdUseCase.execute(id);
      const data = toRoleResponse(result);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  createRole = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = createRoleRequest(req);
      const result = await this.createRoleUseCase.execute(request);
      const data = toRoleResponse(result);
      return res.status(201).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  updateRole = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id, payload } = updateRoleRequest(req);
      const result = await this.updateRoleUseCase.execute(id, payload);
      const data = toRoleResponse(result);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };
}
