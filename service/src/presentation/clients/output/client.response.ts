import type { ClientGender } from '@/domain/clients/client.constants';
import type { OrderResponseDTO } from '@/presentation/orders/output/order.response';

/** Client shape returned to the HTTP client. */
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

/** Client response extended with nested order DTOs. */
export interface ClientWithOrdersResponseDTO extends ClientResponseDTO {
  orders: OrderResponseDTO[];
}
