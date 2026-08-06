export interface UserResponseDTO {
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

  createdBy: string | null;
  createdByName: string | null;
  createdAt: Date;

  updatedBy: string | null;
  updatedByName: string | null;
  updatedAt: Date | null;
}
