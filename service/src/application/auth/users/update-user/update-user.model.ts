/** Partial user update from the HTTP request. */
export interface UpdateUserDTO {
  fullName?: string;
  cellphone?: string | null;
  roleId?: string;
  isActive?: boolean;
  mustChangePassword?: boolean;
  passwordHash?: string;
  updatedBy?: string | null;
}
