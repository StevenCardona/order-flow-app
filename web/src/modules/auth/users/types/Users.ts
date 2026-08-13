export interface User {
  id: string;
  username: string;
  email: string;
  document: string;
  fullName: string;
  cellphone: string | null;
  roleId: string;
  roleName: string;
  isSystemUser: boolean;
  isActive: boolean;
  mustChangePassword: boolean;
  sessionStartedAt: Date | null;
  sessionEndedAt: Date | null;

  createdBy: string | null;
  createdByName: string | null;
  createdAt: Date;

  updatedBy: string | null;
  updatedByName: string | null;
  updatedAt: Date | null;
}

export interface CreateUserDTO {
  username: string;
  email: string;
  document: string;
  fullName: string;
  cellphone: string | null;
  roleId: string;
  createdBy: string | null;
}

export interface UpdateUserDTO {
  fullName?: string;
  cellphone?: string | null;
  roleId?: string;
  isActive?: boolean;
  mustChangePassword?: boolean;
  passwordHash?: string;
  updatedBy?: string | null;
}
