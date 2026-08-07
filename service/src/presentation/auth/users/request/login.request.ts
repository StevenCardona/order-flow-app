import { Request } from 'express';
import { LoginUserDTO } from '@/application/auth/users/login/login.model';

/** Builds the login credentials DTO from the HTTP request. */
export function loginRequest(req: Request): LoginUserDTO {
  return {
    email: req.body.email,
    password: req.body.password,
  };
}
