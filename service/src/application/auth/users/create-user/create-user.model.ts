export interface CreateUserDTO {
  username: string;
  email: string;
  document: string;
  fullName: string;
  cellphone: string | null;
  roleId: string;
  createdBy: string | null;
}

export type CreateUserPersistenceDTO = CreateUserDTO & {
  passwordHash: string;
  mustChangePassword: boolean;
};
