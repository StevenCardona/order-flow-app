/** Partial role update from the HTTP request. */
export interface UpdateRoleDTO {
  name?: string;
  description?: string | null;
  isActive?: boolean;
  updatedBy?: string | null;
}
