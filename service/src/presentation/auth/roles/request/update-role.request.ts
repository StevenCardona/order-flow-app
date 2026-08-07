import { Request } from 'express';
import { UpdateRoleDTO } from '@/application/auth/roles/update-role/update-role.model';

export interface UpdateRoleRequest {
  id: string;
  payload: UpdateRoleDTO;
}

/** Builds the role id + update DTO from the HTTP request. */
export function updateRoleRequest(req: Request): UpdateRoleRequest {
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

  return {
    id: String(req.params.id),
    payload,
  };
}
