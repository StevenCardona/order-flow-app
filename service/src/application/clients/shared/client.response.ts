import type { ClientGender } from '@/persistence/types/constants/client-gender';
import type { OrderResponseDTO } from '@/application/orders/shared/order.response';

export interface ClientResponseDTO {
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

export interface ClientWithOrdersResponseDTO extends ClientResponseDTO {
  orders: OrderResponseDTO[];
}
