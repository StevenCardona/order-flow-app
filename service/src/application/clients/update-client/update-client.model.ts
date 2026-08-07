import type { ClientGender } from '@/domain/clients/client.constants';

/** Partial update payload from the HTTP request for a client. */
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
