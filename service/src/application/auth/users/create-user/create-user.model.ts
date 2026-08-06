/** Create-user payload from the HTTP request / API input. */
export interface CreateUserDTO {
  username: string;
  email: string;
  document: string;
  fullName: string;
  cellphone: string | null;
  roleId: string;
  createdBy: string | null;
}

/** CreateUserDTO plus persistence-only fields prepared by the use case. */
export type CreateUserPersistenceDTO = CreateUserDTO & {
  passwordHash: string;
  mustChangePassword: boolean;
};
