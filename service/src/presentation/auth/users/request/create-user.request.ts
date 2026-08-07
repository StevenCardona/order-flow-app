import { Request } from 'express';
import { CreateUserDTO } from '@/application/auth/users/create-user/create-user.model';

/** Builds the create-user DTO from the HTTP request. */
export function createUserRequest(req: Request): CreateUserDTO {
  return {
    username: req.body.username,
    email: req.body.email,
    document: req.body.document,
    fullName: req.body.fullName,
    cellphone: req.body.cellphone ?? null,
    roleId: req.body.roleId,
    createdBy: req.user?.sub ?? null,
  };
}
