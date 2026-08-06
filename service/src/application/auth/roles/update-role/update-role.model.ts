export interface UpdateRoleDTO {
  name?: string;
  description?: string | null;
  isActive?: boolean;
  updatedBy?: string | null;
}
