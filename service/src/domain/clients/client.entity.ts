import type { ClientGender } from '@/domain/clients/client.constants';
import type { Order } from '@/domain/orders/order.entity';
import { OrderToDomain } from '@/domain/orders/order.entity';
import type { AuditUserRef } from '@/domain/shared/audit-user.ref';
import type {
  ClientWithInclude,
  ClientWithOrdersInclude,
} from '@/persistence/repositories/clients/types/include/client.include';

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
  createdAt: Date;
  updatedBy: string | null;
  updatedAt: Date | null;
  createdByUser?: AuditUserRef | null;
  updatedByUser?: AuditUserRef | null;
  orders?: Order[];
}

export function ClientToDomain(client: ClientWithInclude | ClientWithOrdersInclude): Client {
  const base: Client = {
    id: client.id,
    fullName: client.fullName,
    document: client.document,
    cellphone: client.cellphone,
    gender: client.gender as ClientGender | null,
    email: client.email,
    city: client.city,
    howMeetUs: client.howMeetUs,
    isActive: client.isActive,
    canRemarketing: client.canRemarketing,
    createdBy: client.createdBy,
    createdAt: client.createdAt,
    updatedBy: client.updatedBy,
    updatedAt: client.updatedAt,
    createdByUser: client.createdByUser ?? null,
    updatedByUser: client.updatedByUser ?? null,
  };

  if ('orders' in client && Array.isArray(client.orders)) {
    base.orders = client.orders.map(OrderToDomain);
  }

  return base;
}
