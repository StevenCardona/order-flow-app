import type { ClientGender } from '@/persistence/types/constants/client-gender';

export interface UpdateClientDTO {
  fullName?: string;
  cellphone?: string | null;
  gender?: ClientGender | null;
  email?: string | null;
  city?: string | null;
  howMeetUs?: string | null;
  isActive?: boolean;
  canRemarketing?: boolean;
  updatedBy?: string | null;
}
