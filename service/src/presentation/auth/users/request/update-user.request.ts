import { Request } from 'express';
import { UpdateUserDTO } from '@/application/auth/users/update-user/update-user.model';

export interface UpdateUserRequest {
  id: string;
  payload: UpdateUserDTO;
}

/** Builds the user id + update DTO from the HTTP request. */
export function updateUserRequest(req: Request): UpdateUserRequest {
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

  return {
    id: String(req.params.id),
    payload,
  };
}
