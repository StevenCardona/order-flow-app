import { Request } from 'express';
import { CreateRoleDTO } from '@/application/auth/roles/create-role/create-role.model';

/** Builds the create-role DTO from the HTTP request. */
export function createRoleRequest(req: Request): CreateRoleDTO {
  return {
    name: req.body.name,
    description: req.body.description ?? null,
    createdBy: req.user?.sub ?? null,
  };
}
