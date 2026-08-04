export interface Role {
  id: string;
  name: string;
  description: string | null;
  isActive: boolean;
  isSystemRole: boolean;

  createdBy: string;
  createdAt: Date;
  updatedBy: string | null;
  updatedAt: Date | null;
}
