export interface Role {
  id: string;
  name: string;
  description: string | null;
  isActive: boolean;
  isSystemRole: boolean;

  createdBy: string | null;
  createdByName: string | null;
  createdAt: Date;
  updatedByName: string | null;
  updatedAt: Date | null;
}

export interface CreateRoleDTO {
  name: string;
  description: string | null;
  createdBy: string | null;
}

export interface UpdateRoleDTO {
  name?: string;
  description?: string | null;
  isActive?: boolean;
  updatedBy?: string | null;
}
