import type { ClientGender } from '@/persistence/types/constants/client-gender';

/** Payload from the HTTP request to create a client. */
export interface CreateClientDTO {
  fullName: string;
  document?: string | null;
  cellphone?: string | null;
  gender?: ClientGender | null;
  email?: string | null;
  city?: string | null;
  howMeetUs?: string | null;
  canRemarketing?: boolean;
  createdBy: string;
}
