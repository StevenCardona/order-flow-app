/** Repository create contract after the use case hashes the password and sets flags. */
export interface CreateUserPayload {
  username: string;
  email: string;
  document: string;
  fullName: string;
  cellphone: string | null;
  roleId: string;
  createdBy: string | null;
  passwordHash: string;
  mustChangePassword: boolean;
}
