export interface User {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  document: string;
  fullName: string;
  cellphone: string | null;
  roleId: string;
  isSystemUser: boolean;
  isActive: boolean;
  mustChangePassword: boolean;
  sessionStartedAt: Date | null;
  sessionEndedAt: Date | null;
  createdBy: string | null;
  createdAt: Date;
  updatedBy: string | null;
  updatedAt: Date | null;
}
