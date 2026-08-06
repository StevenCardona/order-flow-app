import { Request, Response, NextFunction } from 'express';
import { GetRoleListUseCase } from '@/application/auth/roles/get-role-list/get-role-list.usecase';
import { GetRoleByIdUseCase } from '@/application/auth/roles/get-role-by-id/get-role-by-id.usecase';
import { CreateRoleUseCase } from '@/application/auth/roles/create-role/create-role.usecase';
import { UpdateRoleUseCase } from '@/application/auth/roles/update-role/update-role.usecase';
import { UpdateRoleDTO } from '@/application/auth/roles/update-role/update-role.model';
import { parseOptionalBoolean } from '@/infrastructure/utils';

export class RoleController {
  constructor(
    private readonly getRoleListUseCase: GetRoleListUseCase,
    private readonly getRoleByIdUseCase: GetRoleByIdUseCase,
    private readonly createRoleUseCase: CreateRoleUseCase,
    private readonly updateRoleUseCase: UpdateRoleUseCase,
  ) {}

  getRolesList = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const activeOnly = parseOptionalBoolean(req.query.isActive) === true;
      const result = await this.getRoleListUseCase.execute(activeOnly);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getRoleById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
      const result = await this.getRoleByIdUseCase.execute(id);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  createRole = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.createRoleUseCase.execute({
        name: req.body.name,
        description: req.body.description ?? null,
        createdBy: req.user?.sub ?? null,
      });
      return res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  updateRole = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
      const payload: UpdateRoleDTO = {
        updatedBy: req.user?.sub ?? null,
      };

      if (req.body.name !== undefined) {
        payload.name = req.body.name;
      }
      if (req.body.description !== undefined) {
        payload.description = req.body.description ?? null;
      }
      if (req.body.isActive !== undefined) {
        payload.isActive = req.body.isActive;
      }

      const result = await this.updateRoleUseCase.execute(id, payload);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };
}
