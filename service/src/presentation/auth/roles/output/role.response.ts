/** API response shape for a role, including audit display names. */
export interface RoleResponseDTO {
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
