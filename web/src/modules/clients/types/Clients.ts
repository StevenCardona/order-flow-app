import type { Order } from '@/modules/orders/types/Orders';

export const CLIENT_GENDERS = ['male', 'female', 'other', 'prefer_not_to_say'] as const;
export type ClientGender = (typeof CLIENT_GENDERS)[number];

export const CLIENT_GENDER_LABEL: Record<ClientGender, string> = {
  male: 'Hombre',
  female: 'Mujer',
  other: 'Otro',
  prefer_not_to_say: 'Prefiere no decir',
};

export interface Client {
  id: string;
  fullName: string;
  document: string | null;
  cellphone: string | null;
  gender: ClientGender | null;
  email: string | null;
  city: string | null;
  howMeetUs: string | null;
  isActive: boolean;
  canRemarketing: boolean;
  createdBy: string;
  createdByName: string | null;
  createdAt: Date;
  updatedBy: string | null;
  updatedByName: string | null;
  updatedAt: Date | null;
}

export interface CreateClientDTO {
  fullName: string;
  document?: string | null;
  cellphone?: string | null;
  gender?: ClientGender | null;
  email?: string | null;
  city?: string | null;
  howMeetUs?: string | null;
  canRemarketing?: boolean;
}

export interface ClientWithOrders extends Client {
  orders: Order[];
}

export interface UpdateClientDTO {
  fullName?: string;
  cellphone?: string | null;
  gender?: ClientGender | null;
  email?: string | null;
  city?: string | null;
  howMeetUs?: string | null;
  isActive?: boolean;
  canRemarketing?: boolean;
}
