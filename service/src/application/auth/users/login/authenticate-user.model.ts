/** Authenticated user result returned after a successful login. */
export interface AuthenticateUser {
  token: string;
  id: string;
  username: string;
  email: string;
  fullName: string;
  roleId: string;
  roleName: string;
  mustChangePassword: boolean;
}
